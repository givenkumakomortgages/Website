/** Canadian fixed-rate residential mortgages compound interest semi-annually. */
export function canadianMonthlyRate(annualPercent: number): number {
  const annual = annualPercent / 100;
  return (1 + annual / 2) ** (1 / 6) - 1;
}

export function monthlyPayment(principal: number, annualPercent: number, years: number): number {
  const payments = Math.round(years * 12);
  if (principal <= 0 || payments <= 0) return 0;
  const rate = canadianMonthlyRate(annualPercent);
  if (rate === 0) return principal / payments;
  const growth = (1 + rate) ** payments;
  return (principal * rate * growth) / (growth - 1);
}

export function formatCad(amount: number): string {
  return amount.toLocaleString('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  });
}

export function formatCadExact(amount: number): string {
  return amount.toLocaleString('en-CA', {
    style: 'currency',
    currency: 'CAD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export type YearRow = {
  year: number;
  principal: number;
  interest: number;
  balance: number;
};

export function yearlySchedule(
  principal: number,
  annualPercent: number,
  years: number,
): YearRow[] {
  const rate = canadianMonthlyRate(annualPercent);
  const payment = monthlyPayment(principal, annualPercent, years);
  const rows: YearRow[] = [];
  let balance = principal;
  const totalYears = Math.round(years);

  for (let year = 1; year <= totalYears && balance > 1; year += 1) {
    let principalPaid = 0;
    let interestPaid = 0;
    for (let month = 0; month < 12 && balance > 1; month += 1) {
      const interest = balance * rate;
      const principalPart = Math.min(balance, payment - interest);
      interestPaid += interest;
      principalPaid += principalPart;
      balance = Math.max(0, balance - principalPart);
    }
    rows.push({
      year,
      principal: principalPaid,
      interest: interestPaid,
      balance,
    });
  }

  return rows;
}

export type AffordabilityInput = {
  annualIncome: number;
  monthlyDebts: number;
  downPayment: number;
  annualTax: number;
  monthlyHeat: number;
  annualPercent: number;
  years: number;
};

export type AffordabilityResult = {
  maxPrice: number;
  mortgage: number;
  payment: number;
};

const GDS_LIMIT = 0.39;
const TDS_LIMIT = 0.44;

/**
 * Illustrative purchase price using common 39% GDS and 44% TDS ratios.
 * Does not apply the federal stress test, default insurance, or lender guidelines.
 */
export function estimateAffordability(input: AffordabilityInput): AffordabilityResult {
  const monthlyIncome = input.annualIncome / 12;
  if (monthlyIncome <= 0) {
    return { maxPrice: 0, mortgage: 0, payment: 0 };
  }

  const housingCosts = input.annualTax / 12 + input.monthlyHeat;
  const gdsRoom = Math.max(0, monthlyIncome * GDS_LIMIT - housingCosts);
  const tdsRoom = Math.max(0, monthlyIncome * TDS_LIMIT - housingCosts - input.monthlyDebts);
  const paymentRoom = Math.min(gdsRoom, tdsRoom);
  const mortgage = principalForPayment(paymentRoom, input.annualPercent, input.years);

  return {
    maxPrice: mortgage + Math.max(0, input.downPayment),
    mortgage,
    payment: paymentRoom,
  };
}

function principalForPayment(payment: number, annualPercent: number, years: number): number {
  const payments = Math.round(years * 12);
  if (payment <= 0 || payments <= 0) return 0;
  const rate = canadianMonthlyRate(annualPercent);
  if (rate === 0) return payment * payments;
  const growth = (1 + rate) ** payments;
  return (payment * (growth - 1)) / (rate * growth);
}
