# Schema Reference Guide

## Screen Schema Structure

```yaml
screen: <PascalCase>          # Required: Screen name
routeName: <PascalCase>       # Optional: Route identifier (defaults to screen)
options:                      # Optional: Screen-level configuration
  useSafeArea: boolean        # Wrap in SafeAreaView
  scroll: boolean             # Wrap in ScrollView
  keyboardAvoiding: boolean   # Wrap in KeyboardAvoidingView
  keyboardBehavior: string    # "padding" | "height" | "position"
  rootClassName: string       # Root View className
layout:                       # Required: Layout tree
  type: string               # Layout/component type
  props:                     # Optional: Props for component
    [key]: value
  children:                  # Optional: Child nodes
    - type: string
      props: {}
      children: []
```

---

## Layout Types

### VStack
Vertical stack layout (flex column)

```yaml
type: VStack
props:
  className: "gap-4 p-6"
children:
  - type: Text
```

### HStack
Horizontal stack layout (flex row)

```yaml
type: HStack
props:
  className: "gap-2 items-center"
children:
  - type: Text
```

### ScrollView
Scrollable container

```yaml
type: ScrollView
props:
  className: "flex-1"
children:
  - type: Text
```

### Center
Centered content container

```yaml
type: Center
children:
  - type: Text
```

### SafeArea
Safe area wrapper

```yaml
type: SafeArea
children:
  - type: Text
```

### KeyboardAvoiding
Keyboard-aware wrapper

```yaml
type: KeyboardAvoiding
props:
  behavior: "padding"
children:
  - type: Input
```

---

## Component Types

### Text
Text display

```yaml
type: Text
props:
  text: "Hello World"
  className: "text-2xl font-bold"
```

### Input
Text input field

```yaml
type: Input
props:
  placeholder: "Email"
  className: "w-full"
```

### Button
Pressable button

```yaml
type: Button
props:
  label: "Sign In"
  className: "bg-primary"
```

### Image
Image display

```yaml
type: Image
props:
  uri: "https://example.com/image.png"
  className: "w-24 h-24"
```

### Spacer
Flexible spacing

```yaml
type: Spacer
props:
  className: "h-4"
```

### Divider
Visual separator

```yaml
type: Divider
props:
  className: "my-4"
```

### Card
Container with styling

```yaml
type: Card
props:
  title: "Card Title"
  className: "p-4"
children:
  - type: Text
```

### Section
Grouped content

```yaml
type: Section
props:
  title: "Section Title"
children:
  - type: Text
```

---

## Complete Example

```yaml
screen: Login
routeName: Login
options:
  useSafeArea: true
  scroll: false
  keyboardAvoiding: true
  keyboardBehavior: "padding"
  rootClassName: "flex-1 bg-background px-6 justify-center"
layout:
  type: VStack
  props:
    className: "gap-4"
  children:
    - type: Text
      props:
        text: "Welcome Back"
        className: "text-3xl font-bold mb-6 text-foreground"
    
    - type: Input
      props:
        placeholder: "Email"
        className: "w-full bg-card border border-border rounded-lg px-4 py-3"
    
    - type: Input
      props:
        placeholder: "Password"
        className: "w-full bg-card border border-border rounded-lg px-4 py-3"
    
    - type: Button
      props:
        label: "Sign In"
        className: "w-full bg-primary rounded-lg py-3 mt-4"
    
    - type: Spacer
      props:
        className: "h-4"
    
    - type: Divider
      props:
        className: "my-4"
    
    - type: HStack
      props:
        className: "gap-2 justify-center"
      children:
        - type: Text
          props:
            text: "Don't have an account?"
            className: "text-muted-foreground"
        
        - type: Button
          props:
            label: "Sign Up"
            className: "text-primary"
```

---

## Validation Rules

- `screen` MUST be PascalCase
- `routeName` MUST match `screen` (if provided)
- Children MUST be valid layout/component nodes
- Unknown types default to `<View>`
- Props support any valid React Native props
- `className` supports NativeWind Tailwind classes

---

## Pro Tips

1. **Keep schemas simple** - Compiler handles complexity
2. **Use semantic classNames** - Leverage NativeWind tokens
3. **Nest strategically** - Don't over-nest, keep it flat when possible
4. **Test incrementally** - Build screen by screen
5. **Let agents help** - Use Copilot/Cline to generate schemas
