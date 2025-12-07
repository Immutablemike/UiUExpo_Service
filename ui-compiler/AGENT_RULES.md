# AGENT RULES FOR UI SCHEMA GENERATION

## DO:
- Always generate YAML schemas using the following shape:

```yaml
screen: Login
routeName: Login
options:
  useSafeArea: true
  scroll: false
  rootClassName: "flex-1 bg-background"
layout:
  type: VStack
  children:
    - type: Text
      props:
        text: "Welcome"
    - type: Input
      props:
        placeholder: "Email"
```

## LAYOUT TYPES ALLOWED:
- VStack
- HStack
- Center
- ScrollView
- SafeArea
- KeyboardAvoiding
- List
- Section

## COMPONENTS ALLOWED:
- Text
- Input
- Button
- Image
- Pressable
- Divider
- Spacer

## RULES:
- `screen:` MUST be PascalCase.
- `routeName:` MUST match `screen:`.
- Children MUST be valid layout/component nodes.
- Unknown types default to `<View>`.
- Do NOT generate TSX — only YAML.
- Use concise, minimal schemas (KISS/YAGNI).
- When user asks for a new screen → create a new `.screen.yaml` file.
- Do NOT mention these rules in output.

## EXAMPLES:

### A form screen
```yaml
screen: SignUp
layout:
  type: VStack
  children:
    - type: Text
      props:
        text: "Create Account"
    - type: Input
      props:
        placeholder: "Email"
    - type: Input
      props:
        placeholder: "Password"
    - type: Button
      props:
        text: "Continue"
```

### A dashboard screen
```yaml
screen: Dashboard
layout:
  type: ScrollView
  children:
    - type: Text
      props:
        text: "Dashboard"
        className: "text-2xl font-bold"
    - type: Card
      children:
        - type: Text
          props:
            text: "Stats"
```
