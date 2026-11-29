# web: React design stack

A Vite + React + TypeScript workspace with the design stack installed. The live usability-study page in `../stay-search/` is plain HTML/CSS/JS and does not use anything here; it keeps deploying to GitHub Pages as before.

## Stack

- **shadcn/ui** on **Tailwind CSS v4**, using **Base UI** primitives (`components.json` style `base-nova`, neutral theme in `src/index.css`). Components live in `src/components/ui/`.
- **Motion** (`motion/react`) for animation.
- **Recharts** and **visx** for charts.
- **Lucide** (`lucide-react`) for icons.

`src/App.tsx` is a smoke-test page that renders one of each. Replace it when real screens move here.

## Run it

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then builds to web/dist
```

## Adding components

```bash
cd web
npx shadcn@latest add dialog
```

## MCP servers for Claude Code

`../.mcp.json` registers two project MCP servers, which Claude Code offers to enable when you open the repo:

- **shadcn**: browses and installs registry components into `web/`.
- **magic** (21st.dev): generates components. It needs a 21st.dev API key in your shell as `TWENTY_FIRST_API_KEY`; the key is never committed.
