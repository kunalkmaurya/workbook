This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Project Rules

### Design System

- Follow **IBM Carbon Design System** (`https://carbondesignsystem.com/`) as the design system and visual/UI reference for this app.

### Component Size

- Keep every React component (and component file) at **150 lines or fewer**.
- Split larger UI sections, helpers, types, and mock/data definitions into smaller, focused files rather than growing a single component file.

### Git & Commit Safety

- **Do not commit anything** (`git commit`, `git push`) unless the user explicitly asks you to commit.
- When the user explicitly asks to commit changes, **always perform a pre-commit check first**:
  1. Inspect `git status` and `git diff` to verify only intended files are staged.
  2. Check `.env`, `.env.example`, and all staged files to ensure no real credentials, passwords, secrets, tokens, or risky/sensitive values are being committed.
  3. Never stage or commit `.env` or any file containing real secrets; abort and warn the user if anything risky is found.
