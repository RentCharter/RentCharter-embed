# rentcharter-embed

Embed [RentCharter](https://rentcharter.org)'s free UK rent-fairness checker on
any website. Your visitors enter their current and proposed rent and get a
plain-English verdict on whether an increase looks above local market rate —
calibrated to ONS Private Rental Market Statistics and VOA local authority data.

- **Drop-in** — one `<script>` tag, or a tiny `mount()` call.
- **White-label** — branding, colours, theme, copy, layout and which result
  blocks to show are all configured per widget at
  [rentcharter.org/for-unions](https://rentcharter.org/for-unions). No code
  changes to restyle.
- **Self-resizing** — the iframe grows/shrinks to fit its content.
- **Privacy-friendly** — anonymous, no cookies set in your visitors' browsers,
  no individual data stored. The maths runs on RentCharter's servers.
- **Zero dependencies**, ~2 kB.

> ℹ️ This package is the **embed loader** for the hosted widget. The rent
> checker itself runs on rentcharter.org and is rendered in a sandboxed iframe —
> so you never ship the dataset or any logic. Free for tenant/renter unions and
> other renter organisations.

---

## Get a key

Create a widget (and customise how it looks) at
**[rentcharter.org/for-unions](https://rentcharter.org/for-unions)**. You'll get
a key like `acme-renters-3f9k2a`. Use it below.

---

## Usage

### 1. Script tag (simplest)

```html
<div id="rentcharter-widget-YOUR_KEY"></div>
<script
  src="https://cdn.jsdelivr.net/npm/rentcharter-embed"
  data-rentcharter-key="YOUR_KEY"
  async
></script>
```

The script auto-mounts into the matching `<div>` (or, if there isn't one,
immediately after itself) and handles resizing.

### 2. Programmatic

```html
<script src="https://cdn.jsdelivr.net/npm/rentcharter-embed"></script>
<div id="rent-checker"></div>
<script>
  RentCharter.mount("#rent-checker", { key: "YOUR_KEY" });
</script>
```

### 3. npm / bundlers

```bash
npm install rentcharter-embed
```

```js
import { mount } from "rentcharter-embed";

mount(document.getElementById("rent-checker"), { key: "YOUR_KEY" });
```

TypeScript types are included. See [`examples/`](./examples) for
**React**, **Vue** and **WordPress**.

### 4. Plain iframe (no JavaScript)

```html
<iframe
  src="https://rentcharter.org/embed/checker?k=YOUR_KEY"
  title="Rent checker"
  loading="lazy"
  style="width:100%;border:0;height:560px"
></iframe>
```

Simplest of all, but you set a fixed height (no auto-resize) and domain checks
fall back to the browser referrer.

---

## API

### `mount(target, options) → HTMLIFrameElement | null`

| Option     | Type                                       | Default                   | Description                                            |
| ---------- | ------------------------------------------ | ------------------------- | ------------------------------------------------------ |
| `key`      | `string` **(required)**                    | —                         | Your widget key from `/for-unions`.                    |
| `baseUrl`  | `string`                                   | `https://rentcharter.org` | RentCharter instance to load from.                     |
| `height`   | `number`                                   | `560`                     | Initial iframe height (px) before the first resize.    |
| `title`    | `string`                                   | `"Rent checker"`          | Accessible iframe title.                               |
| `onResize` | `(height, iframe) => void`                 | —                         | Called whenever the widget reports a new height.       |

`target` is an element or a CSS selector string.

To tear a widget down (remove the iframe and its resize listener):

```js
const iframe = RentCharter.mount("#rent-checker", { key: "YOUR_KEY" });
iframe.dispatchEvent(new Event("rentcharter:destroy"));
```

---

## How it works

The loader inserts an `<iframe>` pointing at
`https://rentcharter.org/embed/checker?k=YOUR_KEY` and passes your page's origin.
The widget posts its content height back to the parent with `postMessage`
(`{ type: "rentcharter:embed:height", key, height }`), which the loader uses to
size the iframe. The loader only trusts height messages from the widget's own
origin for your key.

**Customisation lives server-side.** Branding, accent/theme colours, copy,
field labels, which result blocks show, their order, and the domain allow-list
are all attached to the key — change them at `/for-unions` and every embed of
that key updates. There's nothing to redeploy on your side.

---

## Access control

Each widget can be locked to a list of domains. When that list is set, the
widget only runs when embedded on those sites — anywhere else it shows a short
"not licensed here" notice. This is enforced on RentCharter's servers (at both
render and compute time), so publishing this loader doesn't weaken it. Add every
domain you'll embed on (including subdomains you use) when you create the widget.

---

## Notes

- **Not legal advice.** The widget always shows an "information only — not legal
  advice" line; market estimates are indicative. This is a guardrail and can't be
  removed.
- **Coverage:** England (the data and the Renters' Rights Act context are
  England-specific).
- **Versioning / CDN pinning:** `https://cdn.jsdelivr.net/npm/rentcharter-embed@0.1`
  pins a version; omit the `@…` for the latest. The `npm` CDN/`npm install`
  paths work once the package is published to npm.
- **Before publishing to npm** you can still load it straight from GitHub via
  jsDelivr:
  `https://cdn.jsdelivr.net/gh/RentCharter/RentCharter-embed/embed.js`

## License

[MIT](./LICENSE) © RentCharter. The hosted widget and its data remain part of
RentCharter; this package is just the open embed loader.
