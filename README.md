# Wine Identifier — Legal (Static HTML/CSS/JS)

English-only legal pages for **App Store Connect**: Privacy Policy and Terms of Service.

## Deploy on GitHub Pages
1. Create a **public** repo named `${REPO_NAME}` under `${GITHUB_USERNAME}`.
2. Add the files in this repository to the `main` branch.
3. In GitHub: **Settings → Pages → Build and deployment → Source = Deploy from a branch**, Branch = `main`, Folder = `/ (root)`.

## URLs (use these in the app / App Store Connect)
- Base: `https://${GITHUB_USERNAME}.github.io/${REPO_NAME}/`
- Privacy Policy: `https://${GITHUB_USERNAME}.github.io/${REPO_NAME}/privacy/`
- Terms of Service: `https://${GITHUB_USERNAME}.github.io/${REPO_NAME}/terms/`

## Notes
- Update the “Last updated” dates in `privacy/index.html` and `terms/index.html` whenever you change content.
