# UiUExpo Service - UI Schema Compiler

> **Portable YAML → TSX codegen engine for React Native + Expo Router + NativeWind**

## 🎯 What This Is

A **production-ready UI Schema Compiler** that transforms declarative YAML schemas into fully functional React Native screens.

**Schema → Compiler → Screens → Navigation → App**

- Write YAML descriptions of UI layouts
- Compiler generates TSX components with NativeWind styling
- Expo Router automatically routes everything
- Agents (Copilot/Cline) can drive the entire UI by editing YAML

## 🚀 Core Features

- ✅ **Expo 51 + React 18** - Battle-tested, SDK 54 hell avoided
- ✅ **NativeWind Integration** - Tailwind-style classes for React Native
- ✅ **Expo Router Native** - File-based routing, zero config
- ✅ **Agent-Friendly** - Copilot/Cline can generate entire screens
- ✅ **Portable Toolbox** - Drop into any Expo project
- ✅ **DRY/KISS/YAGNI** - Simple, deterministic, no over-engineering
- ✅ **GitHub Actions Ready** - Auto-regenerate UI on schema changes
- ✅ **VS Code Tasks** - Auto-compile on YAML save

## 📁 Project Structure

```
UiUExpo_Service/
├── app/                          # Expo app (generated later)
│   ├── (generated)/              # AUTO-GENERATED screens
│   │   ├── _layout.tsx
│   │   ├── Login.tsx
│   │   └── ...
│   └── navigation/
│       └── routes.ts             # AUTO-GENERATED route map
│
├── ui-compiler/                  # The codegen engine
│   ├── src/
│   │   ├── types.ts              # TypeScript schema types
│   │   ├── config.ts             # Paths and configuration
│   │   ├── generator.ts          # Core YAML → TSX compiler
│   │   ├── write.ts              # File utilities
│   │   └── index.ts              # CLI entrypoint
│   ├── schemas/                  # YAML screen definitions
│   │   ├── login.screen.yaml
│   │   └── ...
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── .vscode/
│   ├── tasks.json                # Auto-compile on save
│   └── settings.json
│
├── .github/
│   └── workflows/
│       └── ui-codegen.yml        # Auto-rebuild on schema push
│
└── README.md                     # This file
```

## 🔥 Quick Start

### 1. Install Dependencies

```bash
cd ui-compiler
npm install
npm run build
```

### 2. Create a Schema

```yaml
# ui-compiler/schemas/login.screen.yaml
screen: Login
routeName: Login
options:
  useSafeArea: true
  rootClassName: "flex-1 bg-background"
layout:
  type: VStack
  children:
    - type: Text
      props:
        text: "Welcome Back"
        className: "text-3xl font-bold"
    - type: Input
      props:
        placeholder: "Email"
        className: "w-full"
    - type: Button
      props:
        label: "Sign In"
        className: "w-full bg-primary"
```

### 3. Generate Screens

```bash
npx ui-compiler build
```

### 4. Run Expo

```bash
npx expo start
```

Your screen is now live at `/(generated)/login` 🎉

## 📝 Schema Anatomy

### Screen Types
- `screen` - Full-screen views
- `modal` - Modal overlays
- `tabs` - Tab navigation layouts

### Layout Nodes
- `VStack` - Vertical stack
- `HStack` - Horizontal stack
- `ScrollView` - Scrollable container
- `Center` - Centered content
- `SafeArea` - Safe area wrapper
- `KeyboardAvoiding` - Keyboard-aware wrapper

### Components
- `Text` - Text display
- `Input` - Text input
- `Button` - Pressable button
- `Image` - Image display
- `Spacer` - Flexible spacing
- `Divider` - Visual separator
- `Card` - Container with styling
- `Section` - Grouped content

## 🤖 Agent Integration

### For Copilot/Cline:

```
"Create a login screen with email input, password input, and a sign-in button"
```

Copilot generates YAML → Compiler builds screen → Expo hot-reloads

### Agent Rules File

See `ui-compiler/AGENT_RULES.md` for the full protocol agents follow.

## 🔄 GitHub Actions

Auto-regenerate UI when schemas change:

```yaml
# .github/workflows/ui-codegen.yml
on:
  push:
    paths:
      - "ui-compiler/schemas/**"
```

## 🛠️ VS Code Integration

Auto-compile on YAML save (see `.vscode/tasks.json`)

## 🎯 Development Workflow

1. **Agent/Developer** → Edit YAML schema
2. **Compiler** → Generate TSX
3. **Expo Router** → Auto-route
4. **Simulator** → Hot-reload
5. **EAS Build** → Production deploy

## 📚 Documentation

- [Full Compiler Documentation](./ui-compiler/README.md)
- [Agent Rules](./ui-compiler/AGENT_RULES.md)
- [Schema Reference](./docs/SCHEMA.md)
- [VS Code Tasks](./docs/VSCODE.md)

## 🚢 Deployment

```bash
# Preview build
eas build --profile preview --platform ios

# Production build
eas build --profile production --platform all

# OTA update
eas update --branch production
```

## 🧪 Philosophy

**You're not hand-building an app.**  
**You're building the system that builds the app.**

This is codegen done right:
- **Deterministic** - Same schema = same output
- **Versioned** - YAML schemas in git
- **Agent-driven** - AI can architect UI
- **Reproducible** - No drift, no magic
- **Portable** - Drop into any Expo project

## 📖 Tech Stack

- **TypeScript** - Type-safe codegen
- **Zod** - Schema validation
- **Prettier** - Code formatting
- **YAML** - Human-readable schemas
- **Expo Router** - File-based navigation
- **NativeWind** - Tailwind for React Native
- **React Native** - Cross-platform mobile

## 🔐 DRY/KISS/YAGNI Compliance

✅ **DRY** - One source of truth (YAML schemas)  
✅ **KISS** - Minimal abstractions, clear patterns  
✅ **YAGNI** - Build only what's needed, extend later

## 🤝 Contributing

This is a personal toolbox project. Schema suggestions welcome.

## 📄 License

MIT - Use it anywhere

---

**Built for speed. Built for agents. Built to ship.**
