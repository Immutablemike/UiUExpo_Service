# UI Schema Compiler — Expo Router Codegen System

## Overview
This system transforms declarative YAML schemas into fully functional, production-ready React Native screens using Expo Router + NativeWind.

You no longer hand-build screens.  
You describe UI layouts in simple YAML, and the compiler generates:

- Screen components
- Navigation routes
- Expo Router layouts
- NativeWind class structure

This creates a **deterministic, agent-friendly UI factory**.

---

## Folder Structure

```
app/
  (generated)/       # auto-generated TSX screens
  navigation/        # auto-generated routes map
ui-compiler/
  src/               # core compiler logic
  schemas/           # YAML input definitions
```

---

## Schema Format

```yaml
screen: Login
routeName: Login
options:
  useSafeArea: true
  scroll: false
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

## Running the Compiler

### Manually:
```bash
npx ui-compiler build
```

### Automatically via VS Code:
- Save any `.yaml` file inside `ui-compiler/schemas`
- Compiler runs automatically (auto-triggered tasks)
- Expo hot reload updates instantly

### Automatically via GitHub Actions:
- Push → screens regenerate → commit lands automatically

## Adding New Screens

Create: `ui-compiler/schemas/Profile.screen.yaml`

Fill schema → save → compiler handles everything.

## Navigation

The compiler auto-generates: `app/navigation/routes.ts`

Use navigation like:

```typescript
import { router } from "expo-router";
import { routes } from "@/app/navigation/routes";

router.push(routes.Login.href);
```

## Philosophy

- **KISS**: minimal schema → compiler handles complexity
- **DRY**: screens follow one deterministic pattern
- **YAGNI**: no extra abstractions until needed
- **Autonomous**: agents can generate full UI flows

This enables agent-driven, schema-defined UI at scale.
