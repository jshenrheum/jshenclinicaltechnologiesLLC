# Website preview

The company website is a static site in `index.html`. No build step is required.

## Cloudflare Pages deployment

Connect this repository in Cloudflare Pages. For a static site, select no framework, leave the build command empty, and use the repository root as the build output directory. Preview the deployment before connecting the public domain.

For the root domain `jshenclinical.com`, Cloudflare Pages requires the domain to be configured as a Cloudflare zone with Cloudflare nameservers. Before changing nameservers, inventory and reproduce all existing DNS records, including email records (MX, SPF, DKIM, DMARC and mail-host records). Verify business email before and after the change. Domain registration can remain with the existing registrar.

Review all copy, links, product descriptions and contact details before launch.
