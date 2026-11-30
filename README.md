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

The build is static HTML in `dist/`.

## Publish

```bash
npm install
npm run dev
npm run build
```

Production hosting is the existing Vercel project [given-s-heros/website](https://vercel.com/given-s-heros/website).

Pushes to `main` deploy when that project is connected to [github.com/givenkumakomortgages/Website](https://github.com/givenkumakomortgages/Website).

The custom domain `givenmortgages.ca` is attached in the Vercel project domain settings: [vercel.com/given-s-heros/website/settings/domains](https://vercel.com/given-s-heros/website/settings/domains). The `www` host redirects to the apex there.

The domain registration stays at CanSpace. DNS records are added in the CanSpace DNS zone for `givenmortgages.ca`. Those records are the ones Vercel shows on that domains page.

## Contact details used on the site

Taken from Given’s public MPFG profile:

- Phone: 226-975-0636
- Email: gkumako@mortgagesuite.ca
- Book: https://book.mortgagesuite.ca/#/givenkumako
- Apply: https://apply.mortgageboss.ca/MI/given-kumako

A `@givenmortgages.ca` mailbox is not listed because one was not published. Add it in `src/data/site.ts` when the mailbox exists.
