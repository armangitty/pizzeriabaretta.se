# Pizzeria Baretta

Modern website for Pizzeria Baretta in Vasastan, Göteborg — rebuilt from the previous One.com template.

- **Live:** [https://pizzeriabaretta.netlify.app](https://pizzeriabaretta.netlify.app)
- **GitHub:** [https://github.com/armangitty/pizzeriabaretta.se](https://github.com/armangitty/pizzeriabaretta.se)
- **Netlify admin:** [https://app.netlify.com/projects/pizzeriabaretta](https://app.netlify.com/projects/pizzeriabaretta)

## Pages

- `index.html` — Home
- `meny.html` — Full menu
- `lunch.html` — Lunch offer
- `kontakt.html` — Address, hours, map

## Run locally

```bash
python3 -m http.server 8899
```

Open [http://127.0.0.1:8899](http://127.0.0.1:8899).

## Hosting

Hosted on Netlify. To publish updates from this folder:

```bash
netlify deploy --prod --dir .
```
