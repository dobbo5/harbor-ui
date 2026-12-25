# Harbor UI

Harbor's in-house design system, built on [shadcn/ui](https://ui.shadcn.com) with React,
TypeScript, Vite and Tailwind CSS v4.

**Storybook:** https://dobbo5.github.io/harbor-ui/

## Getting started

```bash
pnpm install
pnpm storybook        # http://localhost:6006
pnpm dev              # demo app
pnpm build-storybook  # static build in storybook-static/
pnpm lint
```

Requires Node 26 and pnpm.

## Structure

| Path | Content |
| --- | --- |
| `src/index.css` | Theme: CSS variables for light (`:root`) and dark (`.dark`), mapped with `@theme inline` |
| `src/components/ui/` | Components and their stories |
| `.storybook/` | Storybook configuration, light/dark toolbar switch |
| `components.json` | shadcn CLI configuration |

## Components

Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, Dropdown Menu, Input, Label, Pagination,
Radio Group, Select, Sonner, Switch, Table, Tabs, Textarea, Tooltip.

Add more with the CLI, then write a story next to the component:

```bash
pnpm dlx shadcn@latest add accordion
```

## Theming

Colours use OKLCH. Change the variables in `src/index.css`; components pick them up through
Tailwind utilities such as `bg-primary` and `text-muted-foreground`. Headings use Manrope, body
text uses Inter.

## License

MIT. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Trial line of the live check of 2026-12-25 (é, ü, 色).
