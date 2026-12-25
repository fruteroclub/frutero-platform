# React components styled with CSS tokens

`packages/ui` ships React components as TypeScript source, styled by one plain CSS file (`components.css`) that reads the design tokens as custom properties. React is a peer dependency.

- **Works in both kinds of app.** Astro renders the components to HTML with no browser JavaScript, and loads React only for a part that needs it (an island). A React app imports the same components.
- **The ground decides the colours.** A page section is `fc-paper`, `fc-black` or `fc-fill` (a coloured block). Components read the ground they sit on, so there is no `onDark` property to forget. The main button is orange on paper and black, and black on a coloured block.
- **A component never names a topic's colour.** It reads `data-topic`, so changing a topic's colour is one edit in `tokens.json`.
- **Every visible string arrives through props**, accessible names included. The package holds no message catalogue.

## Considered Options

- **Astro components.** Rejected: only Astro can render them, so Budi and any later React app would need a second copy.
- **Web components.** Rejected: server rendering and forms need extra work, and nobody on the team uses them.
- **Tailwind classes inside the components.** Rejected: every app would need the same Tailwind setup to draw a button. An app can still use Tailwind around them, because the tokens are plain custom properties.
- **A ready-made component library.** Rejected for these first parts, which are native buttons, links and inputs. Reconsider one without styles for the parts that are hard to make accessible, such as menus and dialogs.

## Consequences

An app must compile the TypeScript source and import `tokens.css`, `surfaces.css` and `components.css`. A native iOS or Android app cannot reuse the components, only the values in `tokens.json`.
