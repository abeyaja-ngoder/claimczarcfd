const source = (title, url) => ({ title, url });

export const EDITORIAL_DEFAULTS = {
  author: 'ClaimCzar Research Desk',
  reviewer: 'ClaimCzar Editorial Accuracy Review',
  published: '2026-12-16',
  reviewed: '2026-12-16',
  scope: 'General education only. This guide is jurisdiction-neutral and is not a statement of law, contract interpretation, tax treatment, or investment suitability. Verify the current local rule, document, and professional advice before acting.',
};

const SOURCES = {
  insurance: [
    source('United States — National Association of Insurance Commissioners: Consumer insurance resources', 'https://content.naic.org/consumer'),
    source('United Kingdom — Financial Conduct Authority: Consumers and insurance', 'https://www.fca.org.uk/consumers/insurance'),
    source('Canada — Financial Consumer Agency: Insurance', 'https://www.canada.ca/en/financial-consumer-agency/services/insurance.html'),
    source('Australia — Moneysmart: Insurance', 'https://moneysmart.gov.au/insurance'),
  ],
  business: [
    source('United States — Small Business Administration: Manage your business finances', 'https://www.sba.gov/business-guide/manage-your-business/manage-your-finances'),
    source('United Kingdom — Financial Conduct Authority: Small business guidance', 'https://www.fca.org.uk/firms/small-business'),
    source('Canada — Innovation, Science and Economic Development: Business resources', 'https://ised-isde.canada.ca/site/ised/en'),
    source('Australia — ASIC: For business and companies', 'https://www.asic.gov.au/for-business-and-companies'),
  ],
  money: [
    source('United States — Consumer Financial Protection Bureau: Consumer tools', 'https://www.consumerfinance.gov/consumer-tools/'),
    source('United Kingdom — MoneyHelper: Everyday money', 'https://www.moneyhelper.org.uk/en/everyday-money'),
    source('Canada — Financial Consumer Agency: Financial tools', 'https://www.canada.ca/en/financial-consumer-agency.html'),
    source('Australia — Moneysmart: Money guidance', 'https://moneysmart.gov.au/'),
  ],
  investing: [
    source('United States — Investor.gov: Introduction to investing', 'https://www.investor.gov/introduction-investing'),
    source('United Kingdom — FCA: Investing and checking firms', 'https://www.fca.org.uk/consumers/investments'),
    source('Canada — Canadian Securities Administrators: Investor tools', 'https://www.securities-administrators.ca/investor-tools/'),
    source('Australia — Moneysmart: Investing', 'https://moneysmart.gov.au/investing'),
  ],
  retirement: [
    source('United States — Department of Labor: Retirement plans', 'https://www.dol.gov/general/topic/retirement'),
    source('United Kingdom — MoneyHelper: Pension and retirement', 'https://www.moneyhelper.org.uk/en/pensions-and-retirement'),
    source('Canada — Financial Consumer Agency: Retirement planning', 'https://www.canada.ca/en/financial-consumer-agency/services/financial-toolkit/retirement-planning.html'),
    source('Australia — Moneysmart: Retirement income', 'https://moneysmart.gov.au/retirement-income'),
  ],
  credit: [
    source('United States — CFPB: Credit reports and scores', 'https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/'),
    source('United Kingdom — MoneyHelper: Credit and borrowing', 'https://www.moneyhelper.org.uk/en/everyday-money/credit-and-purchases'),
    source('Canada — Financial Consumer Agency: Credit reports and scores', 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score.html'),
    source('Australia — Moneysmart: Credit and debt', 'https://moneysmart.gov.au/credit-and-debt'),
  ],
};

const worksheet = (prompt, checks) => ({ prompt, checks });

export const ARTICLE_EDITORIAL = {
  'insurance-claim-documentation-system': { sources: SOURCES.insurance, worksheet: worksheet('Build a claim file that an adjuster can approve without asking you to reconstruct the loss.', ['Policy declarations, endorsements, and proof of payment', 'Dated photos, video, receipts, and repair estimates', 'Timeline, correspondence log, and demand letter']) },
  'deductible-vs-premium-tradeoff': { sources: SOURCES.insurance, worksheet: worksheet('Compare premium savings with the cash you would actually need after a loss.', ['Premium at each deductible level', 'Cash available for the deductible without borrowing', 'Expected loss frequency and worst-case year']) },
  'home-insurance-replacement-cost-valuation': { sources: SOURCES.insurance, worksheet: worksheet('Test whether your dwelling limit matches today’s rebuild cost, not yesterday’s purchase price.', ['Rebuild estimate and inflation update', 'Code-upgrade and extended replacement wording', 'Personal property inventory and depreciation']) },
  'auto-insurance-liability-limits': { sources: SOURCES.insurance, worksheet: worksheet('Set liability limits from the assets and income a lawsuit could reach.', ['Bodily injury and property damage limits', 'Umbrella layer and underlying limit requirements', 'Uninsured motorist and medical payments gap']) },
  'flood-insurance-vs-standard-policy': { sources: SOURCES.insurance, worksheet: worksheet('Map flood, sewer backup, and storm surge separately from standard water-damage cover.', ['Flood definition and separate policy requirement', 'Sewer backup endorsement and sub-limit', 'Elevation, mitigation, and recovery reserve']) },
  'health-insurance-network-adequacy': { sources: SOURCES.insurance, worksheet: worksheet('Check whether the doctors, hospitals, and medicines you actually use are covered.', ['In-network provider and facility verification', 'Formulary tier and prior authorization rules', 'Out-of-network exposure and referral requirements']) },
  'travel-insurance-medical-evacuation': { sources: SOURCES.insurance, worksheet: worksheet('Test travel cover against evacuation cost, pre-existing conditions, and activity exclusions.', ['Emergency medical and evacuation limits', 'Pre-existing condition look-back and stability rules', 'Adventure, epidemic, and cancellation exclusions']) },
  'pet-insurance-reimbursement-models': { sources: SOURCES.insurance, worksheet: worksheet('Compare reimbursement, deductible, and waiting-period structures on the same illness scenario.', ['Accident and illness waiting periods', 'Reimbursement percentage and annual limit', 'Pre-existing and hereditary condition wording']) },
  'umbrella-insurance-layering': { sources: SOURCES.insurance, worksheet: worksheet('Verify that umbrella cover sits above adequate underlying limits and covers the right risks.', ['Underlying auto and home liability minimums', 'Excluded business, rental, and intentional acts', 'Worldwide and legal-defence scope']) },
  'renters-insurance-hidden-liability': { sources: SOURCES.insurance, worksheet: worksheet('Separate the landlord’s building cover from your contents and personal liability.', ['Personal property inventory and replacement cost', 'Liability limit and loss-assessment cover', 'Roommate, sublet, and home-business exclusions']) },
  'life-insurance-term-vs-permanent': { sources: SOURCES.insurance, worksheet: worksheet('Compare term and permanent cover using the same death-benefit and cash-value assumptions.', ['Temporary need and term length', 'Permanent cost, surrender, and loan terms', 'Estate, tax, and beneficiary structure']) },
  'disability-insurance-benefit-period': { sources: SOURCES.insurance, worksheet: worksheet('Match the benefit period and elimination period to the income gap you cannot self-fund.', ['Own-occupation and partial disability definitions', 'Elimination period versus emergency fund', 'Benefit duration, COLA, and offset clauses']) },
  'long-term-care-insurance-eligibility': { sources: SOURCES.insurance, worksheet: worksheet('Test care triggers, inflation protection, and elimination periods against realistic care costs.', ['Activities of daily living and cognitive triggers', 'Inflation protection and benefit pool', 'Elimination period and home-care coverage']) },
  'business-interruption-indemnity-period': { sources: SOURCES.business, worksheet: worksheet('Measure how long gross profit takes to recover after physical damage closes the business.', ['Indemnity period and extended recovery wording', 'Waiting period and extra-expense limits', 'Supplier, utility, and civil-authority triggers']) },
  'commercial-property-valuation': { sources: SOURCES.business, worksheet: worksheet('Reconcile property values with replacement cost, stock, and business interruption exposure.', ['Building, contents, and stock valuation basis', 'Coinsurance and ordinance-or-law provisions', 'Seasonal peak and in-transit exposures']) },
  'emergency-fund-sizing-framework': { sources: SOURCES.money, worksheet: worksheet('Size the emergency fund from essential spending and income volatility, not a generic rule.', ['Essential monthly burn rate', 'Income stability and job-search duration', 'Deductibles, debt payments, and refill rule']) },
  'sinking-funds-annual-expenses': { sources: SOURCES.money, worksheet: worksheet('Convert annual and irregular bills into a monthly reserve before they arrive.', ['Annual bill calendar and total', 'Monthly sinking-fund contribution', 'Separate account and refill priority']) },
  'credit-card-utilization-thresholds': { sources: SOURCES.credit, worksheet: worksheet('Model utilization across cards and statement dates before applying for new credit.', ['Aggregate and per-card utilization', 'Statement closing date and payment timing', 'Credit limit, balance, and reporting lag']) },
  'mortgage-rate-vs-points-break-even': { sources: SOURCES.money, worksheet: worksheet('Calculate the break-even month for discount points at your expected holding period.', ['Points cost and rate reduction', 'Monthly payment difference', 'Break-even month and prepayment risk']) },
  'refinancing-break-even-analysis': { sources: SOURCES.money, worksheet: worksheet('Compare total cost, not monthly payment, across the full remaining loan term.', ['Closing costs and new rate', 'Remaining term and total interest', 'Cash-out, penalty, and credit effects']) },
  'debt-payoff-order-strategies': { sources: SOURCES.credit, worksheet: worksheet('Compare avalanche and snowball outcomes on your actual balances and rates.', ['Balance, rate, and minimum payment per debt', 'Interest saved and time to first payoff', 'Motivation, autopay, and relapse controls']) },
  'payday-loan-effective-apr': { sources: SOURCES.credit, worksheet: worksheet('Annualize fees and rollovers to reveal the true cost of short-term borrowing.', ['Fee per borrowing period', 'Effective APR and rollover count', 'Safer alternatives and lender verification']) },
  'inflation-adjusted-return-calculation': { sources: SOURCES.investing, worksheet: worksheet('Convert nominal returns into real purchasing-power outcomes before judging performance.', ['Nominal return and inflation rate', 'Real return and after-tax result', 'Horizon, volatility, and goal shortfall']) },
  'sequence-of-returns-risk': { sources: SOURCES.investing, worksheet: worksheet('Stress-test withdrawals in the first retirement decade, not only average returns.', ['Early-loss scenario and withdrawal rate', 'Cash buffer and rebalancing rule', 'Spending flexibility and longevity reserve']) },
  'diversification-correlation-crisis': { sources: SOURCES.investing, worksheet: worksheet('Check whether holdings move together during the crisis they are meant to cushion.', ['Asset correlation in normal and stress markets', 'Concentrated employer, sector, and currency exposure', 'Liquidity and rebalancing capacity']) },
  'index-fund-tracking-difference': { sources: SOURCES.investing, worksheet: worksheet('Separate fund fees from tracking difference, cash drag, and tax leakage.', ['Expense ratio and benchmark definition', 'Tracking difference and turnover', 'Cash, lending, and withholding-tax effects']) },
  'retirement-withdrawal-order': { sources: SOURCES.retirement, worksheet: worksheet('Sequence taxable, tax-deferred, and tax-exempt withdrawals around income and benefit thresholds.', ['Account type, tax rate, and required distributions', 'Social benefit and Medicare thresholds', 'Legacy, liquidity, and longevity goals']) },
  'social-security-claiming-strategy': { sources: SOURCES.retirement, worksheet: worksheet('Compare claiming ages using household longevity, earnings, and survivor outcomes.', ['Reduced, full, and delayed benefit amounts', 'Spousal and survivor implications', 'Tax, earnings, and break-even analysis']) },
  'annuity-payout-options-analysis': { sources: SOURCES.retirement, worksheet: worksheet('Compare lifetime, period-certain, joint, and refund options on the same premium.', ['Guaranteed period and survivor percentage', 'Inflation adjustment and liquidity', 'Fees, surrender, and insurer strength']) },
  'tax-loss-harvesting-rules': { sources: SOURCES.money, worksheet: worksheet('Build a harvesting plan that respects wash-sale, account, and holding-period rules.', ['Loss, gain, and carryforward inventory', 'Replacement security and wash-sale window', 'Transaction costs and tax-bracket effect']) },
};

export function getEditorial(slug, category) {
  const custom = ARTICLE_EDITORIAL[slug] ?? {};
  return { ...EDITORIAL_DEFAULTS, ...custom, sources: custom.sources ?? SOURCES[category] ?? SOURCES.money };
}
