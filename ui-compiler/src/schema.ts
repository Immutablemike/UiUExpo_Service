// src/schema.ts
import { z } from "zod";

export type UISchemaNode = {
  type: string;
  key?: string;
  props?: Record<string, unknown>;
  children?: UISchemaNode[];
};

const propsSchema = z.record(z.any()).default({});

const nodeSchema: z.ZodType<UISchemaNode> = z.lazy(() =>
  z.object({
    type: z.string().min(1),
    key: z.string().optional(),
    props: propsSchema.optional(),
    children: z.array(nodeSchema).optional(),
  })
);

/**
 * Screen-level options: how the root wrapper behaves.
 * These are all optional; the compiler uses sensible defaults.
 */
const screenOptionsSchema = z
  .object({
    useSafeArea: z.boolean().optional(), // wrap root in SafeAreaView
    scroll: z.boolean().optional(), // wrap inner layout in ScrollView
    keyboardAvoiding: z.boolean().optional(), // outer KeyboardAvoidingView
    keyboardBehavior: z.enum(["padding", "position", "height"]).optional(),
    rootClassName: z.string().optional(), // override default root class
  })
  .partial();

export const screenSchema = z.object({
  id: z.string().optional(), // internal reference / stable id
  screen: z.string().min(1), // human name, e.g. "Login"
  routeName: z.string().optional(), // unique route key; defaults from screen/id
  layout: nodeSchema, // root UI node
  options: screenOptionsSchema.optional(),
});

export type ScreenOptions = z.infer<typeof screenOptionsSchema>;

export type ScreenSchema = z.infer<typeof screenSchema>;

export function validateScreenSchema(
  data: unknown,
  filePath?: string
): ScreenSchema {
  try {
    return screenSchema.parse(data);
  } catch (err) {
    if (filePath && err instanceof Error) {
      // decorate error with filename info for CI / GitHub
      err.message = `Schema error in "${filePath}": ${err.message}`;
    }
    throw err;
  }
}
