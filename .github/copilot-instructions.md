# Workspace instructions

- This is a pnpm Turborepo monorepo.
- Keep shared application state in `packages/state` and shared design tokens in `packages/theme`.
- The Vite app is `apps/web`; the Expo app is `apps/app`; NestJS is `apps/api`.
- Use the existing workspace package names and add workspace dependencies with `workspace:*`.
- Preserve Tailwind classes on web and NativeWind-compatible styles on React Native.
