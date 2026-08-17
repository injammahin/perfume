# AFROBEAUTYSHOP - Browser Error Fix

## Fixed

1. `ScrollToTop` no longer returns the value of `window.scrollTo()` from `useEffect`.
   React effects may only return a cleanup function (or nothing). This was the cause of the `destroy is not a function` crash/blank page.

2. LocalStorage effects in `StoreContext.jsx` now use block bodies so they explicitly return nothing.

3. React Router future flags are enabled in `main.jsx` to opt into the two v7 behaviors mentioned by the development warnings.

4. Added a custom perfume-themed initial loading experience:
   - animated perfume bottle
   - atomized fragrance particles
   - brand reveal
   - animated progress line
   - smooth fade into the storefront
   - body scroll is temporarily locked while loading

## Important after replacing your old project

Stop the Vite server and restart it:

```bash
npm run dev
```

If Vite is still serving an old dependency cache, run:

```bash
rm -rf node_modules/.vite
npm run dev
```

On Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules/.vite
npm run dev
```
