# Monorepo with ESLint and Prettier

This is a monorepo configured with ESLint and Prettier for consistent code quality and formatting across multiple applications.

## Structure

```
.
├── apps/
│   ├── web/          # Next.js application
│   └── mobile/       # React Native application (Expo)
├── .eslintrc.json    # Root ESLint configuration
├── .prettierrc       # Prettier configuration
├── tsconfig.json     # Base TypeScript configuration
└── pnpm-workspace.yaml
```

## Features

- **ESLint** with TypeScript, React, Next.js, and React Native plugins
- **Prettier** for consistent code formatting
- **Import sorting** with automatic organization
- **TypeScript path aliases** (`@/*`) support
- **Monorepo scripts** for linting both apps

## Available Scripts

### Root Level

```bash
# Lint all files in the monorepo
pnpm lint

# Lint and auto-fix issues
pnpm lint:fix

# Format all files with Prettier
pnpm format

# Check formatting without making changes
pnpm format:check

# Lint specific apps
pnpm web:lint
pnpm mobile:lint
```

### App Level

```bash
# In apps/web
cd apps/web
pnpm lint
pnpm lint:fix
pnpm format

# In apps/mobile
cd apps/mobile
pnpm lint
pnpm lint:fix
pnpm format
```

## Configuration Details

### ESLint

- **Parser**: `@typescript-eslint/parser`
- **Plugins**:
  - `@typescript-eslint/eslint-plugin` - TypeScript-specific linting
  - `eslint-plugin-react` - React best practices
  - `eslint-plugin-react-hooks` - React Hooks rules
  - `eslint-plugin-jsx-a11y` - Accessibility rules
  - `eslint-plugin-import` - Import/export syntax
  - `eslint-plugin-react-native` - React Native specific rules
  - `eslint-config-next` - Next.js optimized config

### Import Sorting

Imports are automatically organized in the following order:

1. Built-in modules (React, React Native, Next.js)
2. External packages
3. Internal packages
4. Parent/sibling imports
5. Type imports

Imports within each group are alphabetically sorted.

### TypeScript Path Aliases

Both apps support TypeScript path aliases:

- **Web**: `@/*` maps to `./src/*` in `apps/web`
- **Mobile**: `@/*` maps to `./src/*` in `apps/mobile`

ESLint is configured to resolve these aliases correctly using `eslint-import-resolver-typescript`.

## Setup

Install dependencies:

```bash
pnpm install
```

## IDE Integration

### VS Code

Install the following extensions:

- ESLint
- Prettier - Code formatter

Add to `.vscode/settings.json`:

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

## Next.js Specific

The `apps/web` directory uses Next.js-specific ESLint configuration that includes:

- Core Web Vitals rules
- Next.js best practices
- Automatic React import handling

## React Native Specific

The `apps/mobile` directory uses React Native-specific ESLint configuration that includes:

- React Native best practices
- Platform-specific linting rules
- Expo compatibility

## Troubleshooting

### Path Alias Not Resolving

Make sure `eslint-import-resolver-typescript` is installed and the TypeScript configuration is correct in each app's `tsconfig.json`.

### ESLint Cache Issues

Clear the ESLint cache:

```bash
rm -rf node_modules/.cache
```

### Prettier Conflicts

The `eslint-config-prettier` is included to disable ESLint rules that conflict with Prettier.
