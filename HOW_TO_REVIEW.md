# How to Run Full Code Review

## 🎯 Quick Start - Get Your Code Reviewed NOW

### Option 1: Local Audit (Immediate)

```bash
# Make script executable
chmod +x scripts/run-audit.sh

# Run comprehensive local audit
./scripts/run-audit.sh
```

This will:
- ✅ Build TypeScript
- ✅ Run ESLint
- ✅ Check Prettier formatting
- ✅ Run npm security audit
- ✅ Generate AUDIT_REPORT.md

---

### Option 2: GitHub PR with AI Review (Recommended)

#### Step 1: Install GitHub CLI (if needed)
```bash
brew install gh
gh auth login
```

#### Step 2: Initialize Git & Create Repo
```bash
cd /Users/michaelsprimary/UiUExpo_Service

# Initialize git
git init
git add .
git commit -m "feat: Initial UI Schema Compiler implementation

- Complete YAML → TSX code generation
- Zod schema validation
- Screen options support
- CLI with create command
- Full documentation suite"

# Create GitHub repo
gh repo create UiUExpo_Service --public --source=. --remote=origin --push
```

#### Step 3: Create PR for Code Review
```bash
# Create a development branch
git checkout -b feature/code-audit-request

# Push branch
git push -u origin feature/code-audit-request

# Create PR with template
gh pr create \
  --title "🔍 Code Audit Request - Full Repository Review" \
  --body "$(cat .github/PULL_REQUEST_TEMPLATE.md)" \
  --label "audit,code-quality,security"
```

---

## 🤖 What Automated Reviews You'll Get

### Immediate (GitHub Actions)
1. **TypeScript Compilation** - Validates all types
2. **ESLint** - Code quality and best practices
3. **Prettier** - Formatting consistency
4. **npm audit** - Security vulnerabilities
5. **CodeQL** - GitHub's security scanner
6. **Markdown Lint** - Documentation quality
7. **YAML Lint** - Schema validation

### AI-Powered (CodeRabbit)
- 🧠 Intelligent code review with context
- 🔍 Architecture and design patterns analysis
- 🐛 Bug detection and edge cases
- 📚 Documentation suggestions
- ⚡ Performance optimization tips
- 🔒 Security best practices

### Manual Review Option
Create an issue for human review:
```bash
gh issue create \
  --title "Code Audit Request - Manual Review" \
  --body-file .github/ISSUE_TEMPLATE/code-audit.md \
  --label "audit,code-quality"
```

---

## 🔧 Fix Issues Before PR

### Auto-fix what you can:
```bash
cd ui-compiler

# Fix ESLint issues
npm run lint:fix

# Fix Prettier formatting
npm run format

# Rebuild
npm run build
```

### Check quality score:
```bash
npm run quality
```

---

## 📊 Understanding the Reports

### ESLint Output
- **Errors** 🔴 - Must fix before merge
- **Warnings** 🟡 - Should fix, won't block
- **Info** 🔵 - Suggestions for improvement

### Security Audit Levels
- **Critical** 🚨 - Fix immediately
- **High** ⚠️ - Fix before production
- **Moderate** 📋 - Plan to fix
- **Low** ℹ️ - Optional

### CodeRabbit Review
- **Critical** - Security/performance issues
- **High** - Design pattern violations
- **Medium** - Code quality improvements
- **Low** - Style suggestions

---

## 🎯 Expected Results

For this UI Schema Compiler system:

### Should PASS ✅
- TypeScript compilation
- npm audit (0 critical/high vulnerabilities)
- Basic ESLint rules
- Prettier formatting

### Might Have Warnings ⚠️
- Some ESLint `any` type usage (generator logic)
- Function complexity in `renderNode()` switch
- Console.log statements (intentional for CLI)

### Known Exceptions
- `console.log` in CLI scripts (by design)
- `any` types in schema parsing (YAML is dynamic)
- File system operations (security plugin will flag, but safe)

---

## 🚀 After Review

1. **Address Critical Issues** - Security and bugs first
2. **Fix High Priority** - Design patterns and type safety
3. **Consider Medium** - Code quality improvements
4. **Optional Low** - Style and documentation tweaks
5. **Update PROGRESS.md** - Document decisions and changes
6. **Re-run audit** - Verify fixes worked

---

## 🔐 Security Tokens Setup (Optional)

For enhanced scanning, add these secrets to GitHub:

```bash
# Snyk (advanced security scanning)
gh secret set SNYK_TOKEN --body "your-snyk-token"

# CodeRabbit (AI review - uses GITHUB_TOKEN by default)
gh secret set OPENAI_API_KEY --body "your-openai-key"
```

---

## 📝 Quick Commands Reference

```bash
# Local audit
./scripts/run-audit.sh

# Create GitHub repo
gh repo create UiUExpo_Service --public --source=. --push

# Create PR
gh pr create --title "Code Audit" --fill

# Create issue
gh issue create --title "Manual Review Request" --fill

# Check PR status
gh pr status

# View checks
gh pr checks

# Merge after approval
gh pr merge --auto --squash
```

---

**TL;DR**: Run `./scripts/run-audit.sh` for instant local review, or push to GitHub for full automated + AI review! 🚀
