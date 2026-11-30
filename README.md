# givenmortgages.ca

Residential mortgage site for **Given Kumako**, Mortgage Agent Level 1 (FSRA #M26001144), sponsored by **Mortgage Powered Financial Group Inc.** (FSRA #13720). The Windsor office is Mortgage Suite at 4510 Rhodes Drive, Unit 410.

The design follows the same MPFG agent pattern as [jeremykresky.com](https://jeremykresky.com): licence line on every page, booking and application as the calls to action, and no promise of a rate or an approval. Given’s licence is Level 1, so the site stays with purchases, renewals, refinances, and equity products from financial institutions and NHA-approved lenders. It does not offer private mortgages.

## Develop

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The build is static HTML in `dist/`. CanSpace does not need Node.js to serve it.

## Publish on CanSpace

`givenmortgages.ca` uses CanSpace nameservers. Until the hosting account’s document root is replaced, the domain shows CanSpace’s “domain registered” page.

1. In cPanel, confirm the document root for `givenmortgages.ca` (often `public_html`, or a folder such as `public_html/givenmortgages.ca` for an addon domain).
2. Build locally and zip the **contents** of `dist/` (not the folder itself):

   ```bash
   npm run package:canspace
   ```

3. In cPanel File Manager, open the document root, upload `givenmortgages-canspace.zip`, and extract it so `index.html` sits in that root.
4. Visit `https://givenmortgages.ca/` and a nested page such as `https://givenmortgages.ca/about/`.

`public/.htaccess` is included in the build. It sends `www` and plain HTTP to `https://givenmortgages.ca`.

### Automatic upload

`.github/workflows/deploy-canspace.yml` uploads `dist/` when these repository secrets exist:

| Secret | Example |
| --- | --- |
| `CANSPACE_FTP_SERVER` | hostname from cPanel → FTP Accounts |
| `CANSPACE_FTP_USERNAME` | FTP user |
| `CANSPACE_FTP_PASSWORD` | FTP password |
| `CANSPACE_FTP_DIR` | `/public_html/` or the addon-domain folder. If the FTP account is already jailed to the document root, use `/` |

The workflow runs on pushes to `main` and from the Actions tab. Without the password secret it builds and skips the upload.

## Contact details used on the site

Taken from Given’s public MPFG profile:

- Phone: 226-975-0636
- Email: gkumako@mortgagesuite.ca
- Book: https://book.mortgagesuite.ca/#/givenkumako
- Apply: https://apply.mortgageboss.ca/MI/given-kumako

A `@givenmortgages.ca` mailbox is not listed because one was not published. Add it in `src/data/site.ts` when the mailbox exists.
