# Judit Lecina-Diaz — academic website

A minimal, responsive academic website built with Hugo and prepared for Netlify deployment.

## Included in this version

- Personal portrait on the About page
- Biography based on the 2026 CVA and full CV
- Research themes and current/previous projects
- Selected peer-reviewed publications from the CV
- ORCID, Google Scholar, LinkedIn and professional email links
- Downloadable 2026 academic CV (PDF)
- Netlify deployment configuration

## Publish with Netlify

1. Create a GitHub account (if you do not already have one) and create a new repository.
2. Upload the contents of this folder to the repository.
3. Sign in to Netlify and choose **Add new site → Import an existing project**.
4. Connect GitHub and select the repository. Netlify will use `netlify.toml` to build the Hugo site.
5. Choose a free site name under `netlify.app` in **Site configuration → Domain management**.
6. If you choose a different site name, update `baseURL` in `hugo.toml` to the corresponding `https://YOUR-SITE-NAME.netlify.app/` address, then commit the change.

The current suggested subdomain in `hugo.toml` is `judit-lecina-diaz.netlify.app`; its availability is not yet confirmed. You can choose another free name if it is taken.

## Preview locally

Install Hugo (extended version recommended), then run:

```bash
hugo server -D
```

Open the local address printed by Hugo, usually http://localhost:1313/.

## Update content

- Navigation and site details: `hugo.toml`
- Homepage: `layouts/index.html`
- Design: `assets/css/main.css`
- Page content: files in `content/`
- Portrait (About page): `static/images/judit-lecina-diaz.jpg`
- CV PDF: `static/files/Judit_Lecina-Diaz_CV.pdf`

## Notes before launch

- The Google Scholar profile could not be retrieved automatically; the publication page includes a link to it and a selected list transcribed from the supplied CV.
- Please check the publication metadata and project details once more before the site goes public.
- Additional photographs can be added later without changing the overall site structure.
