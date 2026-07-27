Frontend deployment (quick guide)
--------------------------------

Build locally:

```bash
npm install
npm run build
```

Serve locally (preview):

```bash
npm run preview
```

Deploy to Vercel
----------------
- Create a Vercel project and point it at this repo's `frontend` folder.
- Set the build command to `npm run build` and the output directory to `dist`.
- Ensure environment variables (if any) are set in Vercel: VITE_API_URL.

Deploy to Netlify
-----------------
- Create a new site from Git and point to the `frontend` directory.
- Build command: `npm run build`, publish directory: `dist`.
- Set VITE_API_URL in Netlify environment variables.

Notes
-----
- Before deploying, run `npm run sync:assets` to copy the provided UI images into `public/assets` so they are bundled into the site.
- Backend must be reachable; set `VITE_API_URL` to your backend URL (e.g. https://api.example.com/api).
