/** Site-wide identity and FSRA advertising disclosures.
 * Required on public materials for agents (FSRA):
 * 1) licensed name 2) approved title 3) brokerage authorized name 4) brokerage licence number
 * @see https://www.fsrao.ca/industry/mortgage-brokering/compliance-and-other-resources/mortgage-industry-public-relations-and-advertising-requirements
 */
export const site = {
  agent: {
    licensedName: 'Given Kumako',
    /** FSRA-approved title — must include licence class (Level 1 / Level 2 / Broker). */
    approvedTitle: 'Mortgage Agent Level 1',
    level: 'Level 1',
    licenceNumber: 'M26001144',
    phone: '226-975-0636',
    phoneHref: 'tel:+12269750636',
    email: 'gkumako@mortgagesuite.ca',
    emailHref: 'mailto:gkumako@mortgagesuite.ca',
    linkedIn: 'https://www.linkedin.com/in/givenkumako/',
    instagram: 'https://www.instagram.com/givenkumakomortgages/',
    fsraProfileUrl: 'https://www.fsrao.ca/consumers/mortgage-brokering',
    portrait: '/images/given-kumako.webp',
  },
  brokerage: {
    authorizedName: 'Mortgage Powered Financial Group Inc.',
    shortName: 'MPFG',
    licenceNumber: '13720',
    website: 'https://mpfg.ca/',
    teamProfile: 'https://mpfg.ca/our-team/given-kumako/',
    suiteWebsite: 'https://mortgagesuite.ca/',
    ratesPage: 'https://mpfg.ca/mortgage-rates/',
    headOffice: '3310 South Service Road, Suite 303, Burlington, ON L7N 3M6',
    windsorOffice: '4510 Rhodes Drive, Unit 410, Windsor, ON N8W 5K5',
    windsorMaps: 'https://maps.google.com/?q=4510+Rhodes+Drive+Unit+410+Windsor+ON+N8W+5K5',
  },
  applyUrl: 'https://apply.mortgageboss.ca/MI/given-kumako',
  bookingUrl: 'https://book.mortgagesuite.ca/#/givenkumako',
  siteUrl: 'https://givenmortgages.ca',
  /** Set a GA4 measurement id to enable analytics. Empty string leaves it off. */
  gaMeasurementId: '',
  locale: 'en-CA',
  region: 'Windsor-Essex & across Ontario',
  tagline: 'Residential mortgage guidance for Windsor-Essex homeowners, through MPFG.',
  quote: 'Your mortgage solution? Already Given.',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/buying/', label: 'Buying' },
  { href: '/renewals/', label: 'Renewals' },
  { href: '/refinancing/', label: 'Refinance' },
  { href: '/home-equity/', label: 'Equity' },
  { href: '/tools/', label: 'Tools' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type FeaturedTool = {
  title: string;
  text: string;
  href: string;
  external: boolean;
};

export const featuredTools: FeaturedTool[] = [
  {
    title: 'Payment calculator',
    text: 'Estimate a Canadian mortgage payment from an amount, rate, and amortization. This is an illustration, not a quote.',
    href: '/calculators/payment/',
    external: false,
  },
  {
    title: 'Affordability calculator',
    text: 'Sketch a purchase range from income, debts, and down payment before you book a meeting.',
    href: '/calculators/affordability/',
    external: false,
  },
  {
    title: 'Brokerage rate board',
    text: 'See featured rates published by Mortgage Powered Financial Group. A personal rate depends on the full file.',
    href: site.brokerage.ratesPage,
    external: true,
  },
  {
    title: 'Mortgage application',
    text: 'Start a secure application with Given. Submitting a form does not approve a mortgage.',
    href: site.applyUrl,
    external: true,
  },
  {
    title: 'Book a meeting',
    text: 'Pick a time to talk through a purchase, renewal, refinance, or equity question.',
    href: site.bookingUrl,
    external: true,
  },
];

/** Short compliance line for chrome (header/footer). */
export function complianceLine(): string {
  return `${site.agent.licensedName}, ${site.agent.approvedTitle} (FSRA #${site.agent.licenceNumber}) · ${site.brokerage.authorizedName} (FSRA #${site.brokerage.licenceNumber})`;
}
