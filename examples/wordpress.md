# Embedding on WordPress

No plugin needed.

1. Get your widget key at <https://rentcharter.org/for-unions>.
2. Edit the page or post where you want the rent checker.
3. Add a **Custom HTML** block (Block editor: **+** → "Custom HTML";
   Classic editor: switch to the **Text** tab).
4. Paste this, replacing `YOUR_KEY` in **both** places:

```html
<div id="rentcharter-widget-YOUR_KEY"></div>
<script
  src="https://cdn.jsdelivr.net/npm/rentcharter-embed"
  data-rentcharter-key="YOUR_KEY"
  async
></script>
```

5. Update / publish the page.

The widget resizes itself to fit and works inside your theme's content width.

> **Domain lock:** if you set an allowed-domains list when creating the widget,
> add your WordPress site's domain to it — otherwise the widget will show a
> "not licensed here" notice instead of the tool.
