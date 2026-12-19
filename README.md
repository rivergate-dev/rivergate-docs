# RiverGate documentation

This repository contains the public documentation site published at [docs.rivergate.dev](https://docs.rivergate.dev). It is a self-contained static site: the root directory is the deployment root and no package installation or JavaScript build is required.

## Preview

```sh
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000`. Use an HTTP server rather than `file://` so relative links, styles, scripts, and search work correctly.

## API reference

The REST API page describes the API contract published by [`rivergate-api-spec`](https://github.com/rivergate-dev/rivergate-api-spec). The running server also serves its bundled contract from `/openapi.yaml`.

## Site files

- Each guide is a root-level HTML page with shared styles and theme behavior.
- `search.js` contains the local search index; add every new page there.
- `sitemap.xml` and `robots.txt` describe the published docs site.
- `theme.css`, `theme.js`, and the SVG logos are copied into this repository from the public website so the docs remain independently deployable.

## Deployment

Configure the docs hosting project to deploy this repository's root to `docs.rivergate.dev`. The home website is maintained separately in [`rivergate-website`](https://github.com/rivergate-dev/rivergate-website).

## License

Apache-2.0. See [LICENSE](LICENSE).
