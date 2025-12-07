import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const paths = {
  root: path.resolve(__dirname, ".."),
  schemasDir: path.resolve(__dirname, "..", "schemas"),

  appScreensDir: path.resolve(__dirname, "..", "..", "app", "screens"),

  appGeneratedDir: path.resolve(__dirname, "..", "..", "app", "(generated)"),

  navigationDir: path.resolve(__dirname, "..", "..", "app", "navigation"),

  generatedRoutesFile: path.resolve(
    __dirname,
    "..",
    "..",
    "app",
    "navigation",
    "routes.ts"
  ),
};

export const compilerConfig = {
  schemaFileExtensions: [".yaml", ".yml", ".json"],
  screenFileSuffix: "Screen",
  screenFileExtension: ".tsx",
  prettierConfig: {
    parser: "typescript",
    semi: true,
    singleQuote: false,
    trailingComma: "es5" as const,
    printWidth: 80,
  },
};
