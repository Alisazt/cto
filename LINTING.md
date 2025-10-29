# Linting and Formatting Configuration

This document describes the linting and formatting configuration set up in this monorepo.

## Installed Tools

### ESLint

ESLint is configured at the root level with the following plugins and configurations:

- **@typescript-eslint/eslint-plugin** - TypeScript-specific linting rules
- **@typescript-eslint/parser** - Parser for TypeScript code
- **eslint-plugin-react** - React-specific linting rules
- **eslint-plugin-react-hooks** - Enforces Rules of Hooks
- **eslint-plugin-jsx-a11y** - Accessibility rules for JSX
- **eslint-plugin-import** - Import/export syntax validation
- **eslint-plugin-react-native** - React Native-specific rules
- **eslint-config-next** - Next.js optimized ESLint configuration
- **eslint-config-prettier** - Disables ESLint rules that conflict with Prettier
- **eslint-import-resolver-typescript** - Resolves TypeScript path aliases

### Prettier

Prettier is configured with the following settings:

- Single quotes
- Semicolons
- 2-space indentation
- 100 character line width
- Trailing commas (ES5)
- LF line endings

## Configuration Files

### Root Level

- `.eslintrc.json` - ESLint configuration with overrides for web and mobile apps
- `.prettierrc` - Prettier formatting rules
- `.prettierignore` - Files to exclude from Prettier formatting
- `tsconfig.json` - Base TypeScript configuration

### Apps

Each app has its own:

- `package.json` - With local lint/format scripts
- `tsconfig.json` - Extending the root config with app-specific settings

## Import Sorting

Import statements are automatically organized in the following order:

1. **Built-in modules** (React, React Native, Next.js)
2. **External packages** (from node_modules)
3. **Internal packages** (path aliases like `@/*`)
4. **Parent imports** (`../`)
5. **Sibling imports** (`./`)
6. **Type imports**

Each group is separated by a blank line and sorted alphabetically.

Example:

```typescript
import { useState } from 'react';

import { Button } from 'some-library';

import { MyComponent } from '@/components/MyComponent';

import { helper } from '../utils';

import type { MyType } from './types';
```

## TypeScript Path Aliases

Both apps are configured with the `@/*` path alias:

- **apps/web**: `@/*` → `./src/*`
- **apps/mobile**: `@/*` → `./src/*`

ESLint is configured to resolve these aliases correctly using `eslint-import-resolver-typescript`.

## Available Scripts

### Root Level (from monorepo root)

```bash
# Lint all TypeScript/JavaScript files
pnpm lint

# Lint and auto-fix issues
pnpm lint:fix

# Format all files with Prettier
pnpm format

# Check if files are formatted correctly
pnpm format:check

# Lint specific apps
pnpm web:lint
pnpm mobile:lint
```

### App Level (from within apps/web or apps/mobile)

```bash
# Lint the current app
pnpm lint

# Lint and auto-fix
pnpm lint:fix

# Format files
pnpm format
```

## App-Specific Configurations

### Web (Next.js)

The `apps/web` directory has specific overrides:

- Uses `next/core-web-vitals` config
- Disables `import/no-anonymous-default-export`
- Disables `@next/next/no-html-link-for-pages`
- Configured for browser environment

### Mobile (React Native)

The `apps/mobile` directory has specific overrides:

- Uses `plugin:react-native/all` config
- Configured for React Native environment
- Compatible with Expo

## IDE Integration

### Visual Studio Code

Recommended extensions:

- ESLint (`dbaeumer.vscode-eslint`)
- Prettier - Code formatter (`esbenp.prettier-vscode`)

Recommended settings (`.vscode/settings.json`):

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.workingDirectories": [{ "mode": "auto" }]
}
```

## Ignored Files

The following files and directories are ignored by ESLint and Prettier:

- `node_modules/`
- `dist/` and `build/`
- `.next/` and `out/`
- `coverage/`
- `*.config.js` and `*.config.mjs`
- Lock files (`pnpm-lock.yaml`, etc.)

## Common Issues

### TypeScript Version Warning

You may see a warning about TypeScript version compatibility. This is expected if using a TypeScript version newer than the officially supported range. The linting should still work correctly.

### Import Resolution

If ESLint cannot resolve imports with path aliases:

1. Verify `tsconfig.json` has the correct `paths` configuration
2. Check that `eslint-import-resolver-typescript` is installed
3. Ensure the `import/resolver` settings in `.eslintrc.json` point to the correct TypeScript config files

### Prettier Conflicts

If you see conflicts between ESLint and Prettier:

1. Ensure `eslint-config-prettier` is the last item in the `extends` array in `.eslintrc.json`
2. Run `pnpm format` before `pnpm lint` to format first

## Pre-commit Hooks (Recommended)

Consider adding pre-commit hooks with Husky to automatically lint and format code:

```bash
pnpm add -D husky lint-staged
```

Then configure `.husky/pre-commit` and `.lintstagedrc.json` to run linting and formatting on staged files.
