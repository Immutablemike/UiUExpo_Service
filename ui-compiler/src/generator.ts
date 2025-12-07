// src/generator.ts
import path from "node:path";
import prettier from "prettier";
import { parse as parseYaml } from "yaml";
import { compilerConfig, paths } from "./config.js";
import {
    listFilesRecursive,
    readTextFile,
    toPascalCase,
    writeTextFile,
} from "./fs-utils.js";
import {
    ScreenOptions,
    ScreenSchema,
    UISchemaNode,
    validateScreenSchema,
} from "./schema.js";

type GeneratedScreen = {
  routeName: string;
  componentName: string;
  fileName: string;
  filePath: string;
};

type RenderContext = {
  usedImports: Set<string>;
};

/**
 * Load all schema files, parse YAML/JSON, validate with zod.
 * If any schema is invalid, we throw with filename context so CI can show
 * exactly which file is broken.
 */
export function loadAndValidateSchemas(): ScreenSchema[] {
  const files = listFilesRecursive(
    paths.schemasDir,
    compilerConfig.schemaFileExtensions
  );
  const results: ScreenSchema[] = [];

  for (const filePath of files) {
    const raw = readTextFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    let parsed: unknown;

    try {
      parsed = ext === ".json" ? JSON.parse(raw) : parseYaml(raw);
    } catch (err) {
      if (err instanceof Error) {
        err.message = `Failed to parse schema file "${filePath}": ${err.message}`;
      }
      throw err;
    }

    const validated = validateScreenSchema(parsed, filePath);
    results.push(validated);
  }

  return results;
}

/**
 * Compile all schemas into screen components + the generated routes file.
 */
export async function compileAllScreens(): Promise<GeneratedScreen[]> {
  const schemas = loadAndValidateSchemas();
  const generatedScreens: GeneratedScreen[] = [];

  for (const schema of schemas) {
    const { componentName, routeName, fileName, filePath } =
      await generateScreen(schema);
    generatedScreens.push({ componentName, routeName, fileName, filePath });
  }

  await generateRoutesFile(generatedScreens);
  return generatedScreens;
}

/**
 * Generate a single screen TSX file from a ScreenSchema.
 */
async function generateScreen(schema: ScreenSchema): Promise<GeneratedScreen> {
  const baseName = schema.routeName || schema.id || toPascalCase(schema.screen);
  const componentName = `${baseName}${compilerConfig.screenFileSuffix}`;
  const fileName = `${componentName}${compilerConfig.screenFileExtension}`;
  const filePath = path.join(paths.appScreensDir, fileName);
  const routeName = schema.routeName || baseName;

  const ctx: RenderContext = {
    usedImports: new Set<string>(),
  };

  // root always at least imports View
  ctx.usedImports.add("View");

  const layoutJSX = renderNode(schema.layout, ctx);
  const options: ScreenOptions = schema.options || {};

  const bodyJSX = buildRootWrapper(layoutJSX, options, ctx);

  const reactNativeImports = Array.from(ctx.usedImports).sort().join(", ");

  const screenSource = `import React from "react";
import { ${reactNativeImports} } from "react-native";

export const ${componentName}: React.FC = () => {
  return (
${indentBlock(bodyJSX, 4)}
  );
};
`;

  const formatted = await prettier.format(
    screenSource,
    compilerConfig.prettierConfig
  );
  writeTextFile(filePath, formatted);

  return { componentName, routeName, fileName, filePath };
}

/**
 * Build the root wrapper for the screen:
 * - optional KeyboardAvoidingView
 * - optional SafeAreaView
 * - optional ScrollView
 * - root View fallback
 */
function buildRootWrapper(
  innerLayout: string,
  options: ScreenOptions,
  ctx: RenderContext
): string {
  const rootClass = options.rootClassName || "flex-1 bg-background";

  let content = innerLayout;

  // Optional ScrollView wrapping the inner layout
  if (options.scroll) {
    ctx.usedImports.add("ScrollView");
    content = `<ScrollView keyboardShouldPersistTaps="handled">
${indentBlock(content, 4)}
    </ScrollView>`;
  }

  // Root container: SafeAreaView or View
  let rootTag = "View" as "View" | "SafeAreaView";
  if (options.useSafeArea) {
    rootTag = "SafeAreaView";
    ctx.usedImports.add("SafeAreaView");
  }

  const rootWrapped = `<${rootTag} className="${rootClass}">
${indentBlock(content, 4)}
  </${rootTag}>`;

  // Optional KeyboardAvoidingView outside everything
  if (options.keyboardAvoiding) {
    const behavior = options.keyboardBehavior || "padding";
    ctx.usedImports.add("KeyboardAvoidingView");
    return `<KeyboardAvoidingView behavior="${behavior}" style={{ flex: 1 }}>
${indentBlock(rootWrapped, 4)}
  </KeyboardAvoidingView>`;
  }

  return rootWrapped;
}

/**
 * Render a UISchemaNode into JSX.
 * Extend here to support more semantic node types.
 */
function renderNode(node: UISchemaNode, ctx: RenderContext): string {
  const { type, props = {}, children = [] } = node;

  switch (type) {
    // Layout primitives
    case "VStack":
      ctx.usedImports.add("View");
      return renderElement("View", props, children, ctx, "flex flex-col");

    case "HStack":
      ctx.usedImports.add("View");
      return renderElement("View", props, children, ctx, "flex flex-row");

    case "Center":
      ctx.usedImports.add("View");
      return renderElement(
        "View",
        props,
        children,
        ctx,
        "flex items-center justify-center"
      );

    case "ScrollView":
      ctx.usedImports.add("ScrollView");
      return renderElement("ScrollView", props, children, ctx, "");

    case "SafeArea":
      ctx.usedImports.add("SafeAreaView");
      return renderElement("SafeAreaView", props, children, ctx, "flex-1");

    case "KeyboardAvoiding":
      ctx.usedImports.add("KeyboardAvoidingView");
      return renderElement(
        "KeyboardAvoidingView",
        props,
        children,
        ctx,
        "flex-1"
      );

    // Common building blocks
    case "Card":
      ctx.usedImports.add("View");
      return renderElement(
        "View",
        props,
        children,
        ctx,
        "rounded-xl border border-border bg-card p-4"
      );

    case "Section":
      ctx.usedImports.add("View");
      return renderElement("View", props, children, ctx, "w-full gap-2");

    case "Divider":
      ctx.usedImports.add("View");
      return `<View className="${String(
        props.className || "h-px w-full bg-border my-2"
      )}" />`;

    case "Text":
      ctx.usedImports.add("Text");
      return renderLeafText(props);

    case "Input":
      ctx.usedImports.add("TextInput");
      return renderInput(props);

    case "Button":
      ctx.usedImports.add("Pressable");
      ctx.usedImports.add("Text");
      return renderButton(props);

    case "Image":
      ctx.usedImports.add("Image");
      return renderImage(props);

    case "Spacer":
      ctx.usedImports.add("View");
      return `<View className="${String(props.className || "flex-1")}" />`;

    // Fallback: unknown semantic type => treat as View wrapper
    default:
      ctx.usedImports.add("View");
      return renderElement("View", props, children, ctx, "");
  }
}

/**
 * Generic element renderer.
 */
function renderElement(
  elementName: string,
  props: Record<string, unknown>,
  children: UISchemaNode[],
  ctx: RenderContext,
  defaultClassName: string
): string {
  const { className, ...rest } = props;
  const mergedClass =
    className && typeof className === "string"
      ? `${defaultClassName} ${className}`.trim()
      : defaultClassName;

  const propsString = buildPropsString({ ...rest, className: mergedClass });

  if (!children.length) {
    return `<${elementName}${propsString} />`;
  }

  const childJSX = children
    .map((child) => renderNode(child, ctx))
    .map((line) => indentBlock(line, 4))
    .join("\n");

  return `<${elementName}${propsString}>
${childJSX}
  </${elementName}>`;
}

function renderLeafText(props: Record<string, unknown>): string {
  const { text, className, ...rest } = props;
  const content =
    typeof text === "string"
      ? text
      : typeof text === "number"
        ? String(text)
        : "";
  const propsString = buildPropsString({
    ...rest,
    className: className || "text-foreground",
  });
  return `<Text${propsString}>${escapeText(content)}</Text>`;
}

function renderInput(props: Record<string, unknown>): string {
  const { className, ...rest } = props;
  const propsString = buildPropsString({
    ...rest,
    className:
      className ||
      "w-full border border-border rounded-md px-3 py-2 text-foreground bg-background",
  });
  return `<TextInput${propsString} />`;
}

function renderButton(props: Record<string, unknown>): string {
  const { label, className, ...rest } = props;
  const content =
    typeof label === "string"
      ? label
      : typeof label === "number"
        ? String(label)
        : "Button";

  const containerClass =
    className || "bg-primary rounded-md px-4 py-3 items-center justify-center";

  const pressablePropsString = buildPropsString({
    ...rest,
    className: containerClass,
  });

  return `<Pressable${pressablePropsString}>
  <Text className="text-primary-foreground font-semibold">${escapeText(
    content
  )}</Text>
</Pressable>`;
}

function renderImage(props: Record<string, unknown>): string {
  const { uri, className, ...rest } = props;
  const source =
    typeof uri === "string"
      ? `{ uri: "${uri}" }`
      : '{ uri: "https://via.placeholder.com/300" }';

  const propsString = buildPropsString({
    ...rest,
    className: className || "w-full h-48 rounded-md",
  });

  return `<Image${propsString} source=${source} />`;
}

/**
 * Turn props object into JSX attribute string.
 */
function buildPropsString(props: Record<string, unknown>): string {
  const entries = Object.entries(props).filter(
    ([, value]) => value !== undefined && value !== null
  );
  if (!entries.length) return "";

  const parts = entries.map(([key, value]) => {
    if (key === "className" && typeof value === "string") {
      return `className="${value}"`;
    }
    if (typeof value === "string") {
      return `${key}=${JSON.stringify(value)}`;
    }
    if (typeof value === "number" || typeof value === "boolean") {
      return `${key}={${JSON.stringify(value)}}`;
    }
    return `${key}={${JSON.stringify(value)}}`;
  });

  return " " + parts.join(" ");
}

function escapeText(text: string): string {
  return text.replace(/[{}`]/g, "");
}

function indentBlock(text: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return text
    .split("\n")
    .map((line) => (line.trim().length ? pad + line : line))
    .join("\n");
}

/**
 * Generate the central routes file used by your navigation layer.
 * You can wire this into Expo Router or React Navigation as needed.
 */
async function generateRoutesFile(screens: GeneratedScreen[]): Promise<void> {
  const imports = screens
    .map(
      (s) =>
        `import { ${s.componentName} } from "../screens/${s.componentName}";`
    )
    .join("\n");

  const routesArray = screens
    .map((s) => `{ name: "${s.routeName}", component: ${s.componentName} }`)
    .join(",\n  ");

  const source = `import React from "react";
${imports}

export type GeneratedRoute = {
  name: string;
  component: React.ComponentType<any>;
};

export const generatedRoutes: GeneratedRoute[] = [
  ${routesArray}
];
`;

  const formatted = await prettier.format(source, {
    ...compilerConfig.prettierConfig,
    parser: "typescript",
  });

  writeTextFile(paths.generatedRoutesFile, formatted);
}

/**
 * Main build function - compiles all screens
 */
export async function build(): Promise<void> {
  console.log("🔨 Building UI from schemas...");
  const screens = await compileAllScreens();
  console.log(`✅ Generated ${screens.length} screens`);
}
