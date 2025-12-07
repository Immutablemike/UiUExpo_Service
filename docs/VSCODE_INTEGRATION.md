# VS Code Integration Guide

## Auto-Compile on Save

The system is configured to automatically rebuild screens when you save YAML files.

### How It Works

1. **Save any `.yaml` file** in `ui-compiler/schemas/`
2. **VS Code task triggers** automatically
3. **Compiler runs** `npx ui-compiler build`
4. **Generated files update** in `app/(generated)/`
5. **Expo hot-reloads** instantly in simulator

---

## Manual Task Execution

### Run Compiler Manually

**Command Palette** → `Tasks: Run Task` → `Build UI Compiler`

Or use keyboard shortcut:
- **macOS**: `Cmd + Shift + B`
- **Windows/Linux**: `Ctrl + Shift + B`

---

## Configuration Files

### `.vscode/tasks.json`

Defines the build task:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Build UI Compiler",
      "type": "shell",
      "command": "npx ui-compiler build",
      "problemMatcher": []
    }
  ]
}
```

### `.vscode/settings.json`

Configures auto-run behavior:

```json
{
  "files.watcherExclude": {
    "**/node_modules": true
  },
  "editor.codeActionsOnSave": {
    "source.organizeImports": "explicit"
  },
  "editor.formatOnSave": true,
  "runOnSave.commands": [
    {
      "match": ".*\\.yaml$",
      "cmd": "workbench.action.tasks.runTask",
      "args": ["Build UI Compiler"]
    }
  ]
}
```

**Note**: Requires the `Run on Save` extension:
```
emeraldwalk.RunOnSave
```

---

## Recommended Extensions

### Essential
- **Run on Save** (`emeraldwalk.RunOnSave`) - Auto-trigger compiler
- **YAML** (`redhat.vscode-yaml`) - YAML syntax highlighting and validation

### Helpful
- **NativeWind IntelliSense** - Tailwind class completion
- **React Native Tools** - React Native debugging
- **Expo Tools** - Expo development integration

---

## Workflow Tips

### Quick Screen Creation

1. Create new YAML file: `ui-compiler/schemas/newscreen.screen.yaml`
2. Type schema (Copilot can help!)
3. Save file → compiler runs automatically
4. Check `app/(generated)/` for new screen
5. Navigate to screen in Expo app

### Debugging Schema Issues

If compilation fails:
1. Check terminal output for errors
2. Validate YAML syntax
3. Ensure schema follows structure in `docs/SCHEMA_REFERENCE.md`
4. Check `ui-compiler/AGENT_RULES.md` for valid types

### Performance

- Compiler runs in ~1-2 seconds for typical projects
- If slow, check for large schema files or excessive nesting
- Consider breaking large screens into smaller components

---

## Integration with Expo

### Complete Development Loop

```
Edit YAML → Save → Compiler runs → Expo reloads → Simulator updates
```

**Total time**: ~2-3 seconds from save to screen update

### With EAS Build

```
Edit YAML → Commit → GitHub Action → EAS Build → Production
```

Fully automated pipeline from schema to app store.
