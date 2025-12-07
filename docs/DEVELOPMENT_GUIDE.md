# UI Schema Compiler System — Development Guide

## What You Built

You now have:

- **A schema language** (YAML → describes screens)
- **A compiler** (reads YAML → generates TSX)
- **A nav map** (GeneratedRoutes)
- **Expo Router integration** (screens auto-mounted)
- **Agent compatibility** (Copilot/Cline edit YAML)

This makes your app programmable by AI.

---

## How Screens Are Created

### 1. Agents or humans create:
```
ui-compiler/schemas/login.screen.yaml
```

### 2. Compiler outputs:
```
app/(generated)/Login.tsx
app/navigation/routes.ts
```

### 3. Expo Router finds files → builds routes automatically

---

## Navigation Rules

**You do NOT maintain route configs.**  
Expo Router handles navigation.

Your compiler adds:
- Agent-friendly lookup (`routes.Login.href`)
- Deterministic route naming
- Stable component names

This lets AI reason about navigation cleanly.

---

## Schema Anatomy

### Minimum viable schema:
```yaml
screen: Login
layout:
  type: VStack
  children:
    - type: Text
      props:
        text: "Welcome"
```

### Advanced schema:
```yaml
options:
  useSafeArea: true
  scroll: true
  keyboardAvoiding: true
  keyboardBehavior: padding
  rootClassName: "flex-1 bg-background"
```

### Available node types:
- **Layout**: VStack, HStack, Center, ScrollView, SafeArea, KeyboardAvoiding
- **Components**: Text, Input, Button, Image, Spacer
- **Semantic**: Card, Section, Divider
- **Unknown** → default `<View>`

---

## "Generate → Preview" Loop

1. **Edit YAML**
2. **Run**: `npx ui-compiler build`
3. **Expo auto-refreshes**: `npx expo start`
4. **Simulator updates instantly**
5. **EAS builds when ready**

This is your agent-driven pipeline.

---

## GitHub Actions (Automation)

Workflow triggers on:
```yaml
on:
  push:
    paths:
      - ui-compiler/schemas/**
```

Action:
1. Validate schema
2. Generate screens
3. Commit generated TSX

Your UI is version controlled and reproducible.

---

## Best Practices

- ✅ Keep schema small → compiler does the heavy lifting
- ✅ Never hand-edit generated screens
- ✅ Use meaningful `routeName` values
- ✅ Let agents manage schema complexity gradually
- ✅ Treat the compiler like infrastructure

---

## How to Extend Later

You can add:
- Tab navigation
- Drawer navigation
- Theming variants
- Auto-form generation
- Modal screens `((modals)/)`
- Global layouts
- Server-driven UI

**But only when needed (YAGNI).**

---

## The Philosophy

**You aren't hand-building an app.**  
**You're building the system that builds the app.**

This is codegen done right.
