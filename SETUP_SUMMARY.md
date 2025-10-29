# Lint Configuration Setup Summary

This document provides a quick summary of the linting and formatting configuration that has been set up.

## ✅ Completed Requirements

### 1. ESLint Configuration at Monorepo Root

- **File**: `.eslintrc.json`
- **Parser**: `@typescript-eslint/parser`
- **Extends**: ESLint recommended, TypeScript, React, React Hooks, JSX A11y, Import, Prettier

### 2. Prettier Configuration at Monorepo Root

- **File**: `.prettierrc`
- **Settings**: Single quotes, semicolons, 2-space tabs, 100 char width

### 3. TypeScript Support

- **Plugins**: `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`
- **Base Config**: `tsconfig.json` at root
- **App Configs**: `apps/web/tsconfig.json` and `apps/mobile/tsconfig.json`

### 4. React/Next.js Plugins

- **Plugins**: `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-config-next`
- **Override**: Specific configuration for `apps/web/**/*` files

### 5. React Native Plugins

- **Plugin**: `eslint-plugin-react-native`
- **Override**: Specific configuration for `apps/mobile/**/*` files

### 6. Project-wide Lint and Format Scripts

```json
{
  "lint": "eslint . --ext .js,.jsx,.ts,.tsx",
  "lint:fix": "eslint . --ext .js,.jsx,.ts,.tsx --fix",
  "format": "prettier --write \"**/*.{js,jsx,ts,tsx,json,md,css,scss,yaml,yml}\"",
  "format:check": "prettier --check \"**/*.{js,jsx,ts,tsx,json,md,css,scss,yaml,yml}\"",
  "web:lint": "pnpm --filter web lint",
  "mobile:lint": "pnpm --filter mobile lint"
}
```

### 7. Import Sorting

- **Plugin**: `eslint-plugin-import`
- **Rule**: `import/order` configured with custom groups
- **Order**:
  1. React and framework imports (React, React Native, Next.js)
  2. External packages
  3. Internal imports (`@/*` path aliases)
  4. Parent/sibling imports
  5. Type imports
- **Features**: Alphabetical sorting within groups, blank lines between groups

### 8. TypeScript Path Aliases Resolution

- **Resolver**: `eslint-import-resolver-typescript`
- **Web App**: `@/*` → `apps/web/src/*`
- **Mobile App**: `@/*` → `apps/mobile/src/*`
- **Configuration**: Set in each app's `tsconfig.json` and resolved by ESLint

### 9. Per-App Linting via pnpm

- **Web**: `pnpm web:lint` or `cd apps/web && pnpm lint`
- **Mobile**: `pnpm mobile:lint` or `cd apps/mobile && pnpm lint`
- Each app has its own lint scripts in `package.json`

## File Structure

```
project/
├── .eslintrc.json              # Root ESLint configuration
├── .prettierrc                 # Prettier configuration
├── .prettierignore             # Prettier ignore patterns
├── .gitignore                  # Git ignore patterns
├── tsconfig.json               # Base TypeScript config
├── package.json                # Root package with dev dependencies and scripts
├── pnpm-workspace.yaml         # pnpm workspace configuration
├── README.md                   # Project documentation
├── LINTING.md                  # Detailed linting documentation
└── apps/
    ├── web/                    # Next.js application
    │   ├── package.json        # Web app dependencies and scripts
    │   ├── tsconfig.json       # Web app TypeScript config (extends root)
    │   ├── next.config.js      # Next.js configuration
    │   └── src/
    │       ├── app/
    │       │   └── page.tsx    # Example Next.js page with path alias
    │       ├── components/
    │       │   ├── Example.tsx
    │       │   └── TestImports.tsx  # Demonstrates import sorting
    │       └── utils/
    │           └── helpers.ts
    └── mobile/                 # React Native application
        ├── package.json        # Mobile app dependencies and scripts
        ├── tsconfig.json       # Mobile app TypeScript config (extends root)
        └── src/
            ├── App.tsx         # Example React Native app with path alias
            └── components/
                └── Example.tsx
```

## Quick Test Commands

```bash
# Lint all files
pnpm lint

# Auto-fix linting issues
pnpm lint:fix

# Format all files
pnpm format

# Check formatting
pnpm format:check

# Lint specific apps
pnpm web:lint
pnpm mobile:lint
```

## Example: Import Sorting

Before auto-fix:

```typescript
import axios from 'axios';
import { useState } from 'react';
import Link from 'next/link';
import { MyComponent } from '@/components/MyComponent';
```

After `pnpm lint:fix`:

```typescript
import { useState } from 'react';

import Link from 'next/link';

import axios from 'axios';

import { MyComponent } from '@/components/MyComponent';
```

## Installed Dependencies

### Root Level (devDependencies)

- `@typescript-eslint/eslint-plugin`
- `@typescript-eslint/parser`
- `eslint`
- `eslint-config-next`
- `eslint-config-prettier`
- `eslint-import-resolver-typescript`
- `eslint-plugin-import`
- `eslint-plugin-jsx-a11y`
- `eslint-plugin-react`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-native`
- `prettier`
- `typescript`

### Web App

- `next`, `react`, `react-dom`
- TypeScript types for Node, React, React DOM

### Mobile App

- `expo`, `react`, `react-native`
- `@babel/core`
- TypeScript types for React

## Notes

- The TypeScript version warning is expected and can be ignored
- ESLint and Prettier are configured to work together without conflicts
- Path aliases are properly resolved in both apps
- Import sorting is automatic when running `lint:fix`
