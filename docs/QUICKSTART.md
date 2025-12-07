# Quick Start Guide

## Installation

### 1. Install Compiler Dependencies

```bash
cd ui-compiler
npm install
npm run build
```

### 2. Verify Installation

```bash
npx ui-compiler build
```

You should see: `UI generated successfully.`

---

## Create Your First Screen

### 1. Create a Schema File

Create `ui-compiler/schemas/welcome.screen.yaml`:

```yaml
screen: Welcome
routeName: Welcome
options:
  useSafeArea: true
  rootClassName: "flex-1 bg-background items-center justify-center"
layout:
  type: VStack
  props:
    className: "gap-6 px-6"
  children:
    - type: Text
      props:
        text: "Welcome to the App"
        className: "text-4xl font-bold text-foreground"
    
    - type: Text
      props:
        text: "Get started by exploring"
        className: "text-lg text-muted-foreground"
    
    - type: Button
      props:
        label: "Continue"
        className: "bg-primary px-8 py-3 rounded-lg"
```

### 2. Compile

```bash
npx ui-compiler build
```

### 3. Check Generated Files

You should now have:
- `app/(generated)/Welcome.tsx`
- `app/(generated)/_layout.tsx`
- `app/navigation/routes.ts`

---

## Run with Expo

### 1. Start Expo Dev Server

```bash
npx expo start
```

### 2. Open Simulator

- Press `i` for iOS simulator
- Press `a` for Android emulator

### 3. Navigate to Your Screen

The screen is available at route: `/(generated)/welcome`

---

## Agent-Driven Development

### Using Copilot/Cline

Simply tell the agent:

```
"Create a login screen with email, password inputs, and a sign-in button"
```

The agent will:
1. Generate the YAML schema
2. Save to `ui-compiler/schemas/login.screen.yaml`
3. Compiler auto-runs (if VS Code tasks configured)
4. Screen appears in your app

---

## VS Code Auto-Compile Setup

### 1. Install Extension

Install `Run on Save` extension:
```
emeraldwalk.RunOnSave
```

### 2. Verify Configuration

Check that `.vscode/settings.json` exists with auto-run config.

### 3. Test

- Edit any `.yaml` file in `ui-compiler/schemas/`
- Save the file
- Watch terminal - compiler should run automatically
- Expo should hot-reload

---

## Common Workflows

### Create Screen from Template

```bash
# Copy an existing schema
cp ui-compiler/schemas/login.screen.yaml ui-compiler/schemas/profile.screen.yaml

# Edit the new file
# Change screen name and layout

# Save → compiler runs → screen exists
```

### Modify Existing Screen

```bash
# Edit the schema file
vi ui-compiler/schemas/login.screen.yaml

# Save → compiler regenerates the screen
# Expo hot-reloads automatically
```

### Add Navigation

```typescript
import { router } from "expo-router";
import { routes } from "@/app/navigation/routes";

// Navigate to any generated screen
router.push(routes.Welcome.href);
router.push(routes.Login.href);
router.push(routes.Dashboard.href);
```

---

## Troubleshooting

### Compiler Fails

- Check YAML syntax
- Verify schema structure matches `docs/SCHEMA_REFERENCE.md`
- Check terminal for error messages

### Screen Doesn't Appear

- Verify file was generated in `app/(generated)/`
- Restart Expo dev server
- Check Expo Router is properly configured

### Auto-Compile Not Working

- Verify `Run on Save` extension is installed
- Check `.vscode/settings.json` exists
- Manually run task to test: `Cmd+Shift+B`

---

## Next Steps

- Read `docs/SCHEMA_REFERENCE.md` for all available components
- Read `docs/DEVELOPMENT_GUIDE.md` for best practices
- Set up GitHub Actions for automated deployment
- Explore agent-driven development workflows

**You're ready to build!** 🚀
