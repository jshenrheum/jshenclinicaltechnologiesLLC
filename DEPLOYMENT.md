# Website preview

The website is a static page in `index.html`. No build step is required. The repository is connected to the existing `jshenclinicaltechnologiesllc` Cloudflare Worker. `wrangler.jsonc` configures its static assets and branch previews; `.assetsignore` excludes repository documentation and configuration from the website assets.

The production workers.dev URL is disabled in the configuration. Review the site and preview deployment before enabling an address or connecting the public domain.

Before changing domain nameservers or DNS, inventory and reproduce all existing DNS records, including email records (MX, SPF, DKIM, DMARC and mail-host records). Verify business email before and after the change. Domain registration can remain with the existing registrar.

Review all copy, links, product descriptions and contact details before launch.
