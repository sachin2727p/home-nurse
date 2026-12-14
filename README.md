# Home Nurse

Static website source for the Home Nurse project.

## Deploy to BigRock cPanel

1. Create a new cPanel Git repository under **Domains > Git Version Control**.
2. Connect it to `https://github.com/sachin2727p/home-nurse.git`.
3. Choose the `main` branch.
4. Set the repository clone path to a location outside `public_html`, for example
   `/home/USERNAME/repositories/home-nurse`.
5. Open the deployed repository in cPanel and confirm that the **Deploy HEAD Commit**
   action uses the included `.cpanel.yml`.

The deployment file copies the repository contents to `$HOME/public_html/`, where
BigRock/cPanel serves the website. When files are removed from Git, cPanel's git
deployment does not remove stale files from `public_html`; remove obsolete files
through cPanel File Manager if needed.

Before deploying, replace `YOUR-DOMAIN.example` in `robots.txt` and `sitemap.xml`
with the final production domain.
