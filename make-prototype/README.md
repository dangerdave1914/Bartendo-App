# Bartendo Make prototype

This standalone Vite prototype is separate from the existing [Next.js app](../Bartendo-App/) and [HTML prototype](../Bartendo-App/prototype/). The Figma Make preview runs this prototype. Orders, ID checks, and payments are simulated; changes stay in the current browser session.

From the repository root, with Node 22 and pnpm 10:

```sh
pnpm --dir make-prototype install --frozen-lockfile
pnpm --dir make-prototype dev
```

Open the URL shown by Vite. To check types and build:

```sh
pnpm --dir make-prototype exec tsc --noEmit
pnpm --dir make-prototype build
```
