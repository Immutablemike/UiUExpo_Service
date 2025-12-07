export interface ScreenSchema {
  screen: string;
  routeName?: string;
  options?: {
    useSafeArea?: boolean;
    scroll?: boolean;
    keyboardAvoiding?: boolean;
    keyboardBehavior?: "padding" | "height" | "position";
    rootClassName?: string;
  };
  layout: LayoutNode;
}

export interface LayoutNode {
  type: string;
  props?: Record<string, any>;
  children?: LayoutNode[];
}
