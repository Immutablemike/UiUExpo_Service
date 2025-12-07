# Project Structure

```
UiUExpo_Service/
│
├── .github/
│   └── workflows/
│       └── ui-codegen.yml           # Auto-rebuild on schema changes
│
├── .vscode/
│   ├── tasks.json                   # Compiler build task
│   └── settings.json                # Auto-run on YAML save
│
├── app/                              # [TO BE CREATED BY USER]
│   ├── (generated)/                  # AUTO-GENERATED screens
│   │   ├── _layout.tsx               # Stack layout
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── Dashboard.tsx
│   └── navigation/
│       └── routes.ts                 # AUTO-GENERATED route map
│
├── docs/
│   ├── DEVELOPMENT_GUIDE.md         # Development workflow and philosophy
│   ├── SCHEMA_REFERENCE.md          # Complete schema documentation
│   ├── VSCODE_INTEGRATION.md        # VS Code setup and usage
│   └── QUICKSTART.md                # Getting started guide
│
├── memory-bank/
│   ├── activeContext.md
│   ├── architect.md
│   ├── decisionLog.md
│   ├── productContext.md
│   ├── progress.md
│   ├── projectBrief.md
│   └── systemPatterns.md
│
├── ui-compiler/                     # THE CORE COMPILER
│   ├── src/
│   │   ├── types.ts                 # TypeScript schema types
│   │   ├── config.ts                # Paths and configuration
│   │   ├── generator.ts             # YAML → TSX compiler engine
│   │   ├── write.ts                 # File utilities
│   │   └── index.ts                 # CLI entrypoint
│   │
│   ├── schemas/                     # YAML screen definitions
│   │   ├── login.screen.yaml
│   │   ├── register.screen.yaml
│   │   └── dashboard.screen.yaml
│   │
│   ├── AGENT_RULES.md               # Copilot/Cline instructions
│   ├── README.md                    # Compiler documentation
│   ├── package.json
│   └── tsconfig.json
│
├── README.md                        # Main project documentation
└── UIUExplo_Service_Brief.md       # Original design document (reference)
```

---

## File Categories

### 🔵 Core Compiler (ui-compiler/)
**DO NOT MODIFY GENERATED CODE**

- `src/` - TypeScript compiler implementation
- `schemas/` - YAML screen definitions (EDIT THESE)
- `AGENT_RULES.md` - Rules for AI agents

### 🟢 Generated Code (app/)
**NEVER HAND-EDIT**

- `app/(generated)/` - Auto-generated screen components
- `app/navigation/routes.ts` - Auto-generated route map

### 🟡 Configuration
- `.vscode/` - VS Code automation
- `.github/workflows/` - GitHub Actions

### 🟣 Documentation
- `docs/` - Complete system documentation
- `README.md` - Project overview

### ⚪ Memory Bank
- `memory-bank/` - Project tracking and context

---

## File Ownership

| Path | Owner | Notes |
|------|-------|-------|
| `ui-compiler/schemas/*.yaml` | **Developer/Agent** | Edit freely |
| `ui-compiler/src/*.ts` | **System** | Modify with care |
| `app/(generated)/*` | **Compiler** | NEVER edit manually |
| `app/navigation/routes.ts` | **Compiler** | NEVER edit manually |
| `docs/*.md` | **Developer** | Update as needed |
| `.vscode/*` | **Developer** | Configure per preference |

---

## Next Steps

1. **Install Dependencies**
   ```bash
   cd ui-compiler && npm install && npm run build
   ```

2. **Generate Screens**
   ```bash
   npx ui-compiler build
   ```

3. **Set Up Expo App**
   - Create `app/` directory structure
   - Configure Expo Router
   - Install NativeWind

4. **Start Development**
   - Edit YAML schemas
   - Watch screens generate
   - Build with agents

See `docs/QUICKSTART.md` for detailed setup instructions.
