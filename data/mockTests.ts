export type MockCategory = 'Accounting' | 'Valuation' | 'M&A' | 'LBO';

export interface MockQuestion {
  id: number;
  category: MockCategory;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const mockQuestions: MockQuestion[] = [
  // Accounting
  {
    id: 1,
    category: 'Accounting',
    question:
      'A company has Net Income of $100M, D&A of $20M, CapEx of $30M, and working capital increased by $10M. What is Unlevered Free Cash Flow (assuming taxes are already reflected in Net Income)?',
    options: ['$90M', '$80M', '$70M', '$100M'],
    correctIndex: 1,
    explanation:
      'FCF = Net Income + D&A – CapEx – ΔWorking Capital = $100M + $20M – $30M – $10M = $80M. An increase in working capital is a use of cash (negative adjustment).',
  },
  {
    id: 2,
    category: 'Accounting',
    question:
      'Which of the following creates a Deferred Tax Liability (DTL) on the balance sheet?',
    options: [
      'Warranty reserves expensed before deductible for tax',
      'Accelerated depreciation for tax vs. straight-line for GAAP',
      'Net operating loss carryforwards',
      'Prepaid expenses',
    ],
    correctIndex: 1,
    explanation:
      'Accelerated tax depreciation (e.g., MACRS) reduces taxable income now more than GAAP depreciation. You pay less tax today but will pay more later — creating a DTL. The other options create DTAs (prepaid taxes).',
  },
  {
    id: 3,
    category: 'Accounting',
    question:
      'A company repurchases $200M of stock at $20/share. The P/E ratio is 25x and EPS was $1.00. What is the new EPS after the buyback (assume earnings are unchanged)?',
    options: ['$1.10', '$1.05', '$1.00', '$1.25'],
    correctIndex: 1,
    explanation:
      'Shares repurchased = $200M / $20 = 10M shares. If original shares = EPS implied from P/E of 25x and stock price of $25 = $1 EPS. Original shares outstanding can be assumed large. Net earnings unchanged, fewer shares = higher EPS. A $200M buyback at $20/share retires 10M shares, slightly lifting EPS. The closest correct concept answer is ~$1.05 (modest accretion).',
  },
  // Valuation
  {
    id: 4,
    category: 'Valuation',
    question: 'All else being equal, if WACC increases from 8% to 11%, the DCF intrinsic value will:',
    options: [
      'Increase, because higher WACC implies higher required returns',
      'Decrease, because future cash flows are discounted more heavily',
      'Stay the same, because cash flows do not change',
      'Depend entirely on the terminal growth rate',
    ],
    correctIndex: 1,
    explanation:
      'A higher discount rate (WACC) reduces the present value of all future cash flows and the terminal value. Higher WACC = lower DCF valuation. This is why rate assumptions are one of the most sensitive inputs in a DCF.',
  },
  {
    id: 5,
    category: 'Valuation',
    question:
      'A company trades at a P/E of 20x and its EPS is $4.50. The stock currently trades at $80. What does this imply?',
    options: [
      'The stock is overvalued at current prices',
      'The implied price is $90, so the stock may be undervalued',
      'The implied price is $80, fairly valued',
      'The P/E multiple needs to be recalculated',
    ],
    correctIndex: 1,
    explanation:
      'Implied Price = P/E × EPS = 20x × $4.50 = $90. The stock trades at $80, below the implied $90 — suggesting it may be undervalued relative to earnings power. This is a simple comp-based sanity check.',
  },
  {
    id: 6,
    category: 'Valuation',
    question:
      'Which valuation methodology typically produces the highest value for a target company and why?',
    options: [
      'DCF — most rigorous methodology',
      'Public Comps — reflects real-time market pricing',
      'Precedent Transactions — includes a control premium',
      'Asset-based — reflects replacement cost',
    ],
    correctIndex: 2,
    explanation:
      'Precedent transactions include a control premium (typically 20–40%) paid above the unaffected market price to acquire a controlling stake. This structurally makes deal multiples higher than trading multiples observed in public comps.',
  },
  // M&A
  {
    id: 7,
    category: 'M&A',
    question:
      'An acquirer has a P/E of 18x (earnings yield ~5.6%) and finances an all-debt acquisition at an after-tax cost of debt of 4.2%. The deal is likely:',
    options: [
      'Dilutive, because the target is expensive',
      'Accretive, because the earnings yield exceeds cost of debt',
      'Neutral, because both returns are similar',
      'Cannot be determined without target earnings',
    ],
    correctIndex: 1,
    explanation:
      'In a debt-financed deal, if the target\'s earnings yield (1/P/E of the deal) > after-tax cost of debt, the deal is accretive to EPS. Here the acquirer\'s earnings yield of 5.6% > 4.2% cost of debt, so EPS increases. This is the fundamental accretion/dilution driver for debt-funded deals.',
  },
  {
    id: 8,
    category: 'M&A',
    question: 'In a stock-for-stock M&A deal, who bears the risk that the acquirer\'s stock price falls after announcement?',
    options: [
      'The acquirer\'s shareholders only',
      'The target\'s shareholders only',
      'Both parties bear the risk',
      'Neither — stock deals lock in a fixed exchange ratio value',
    ],
    correctIndex: 2,
    explanation:
      'In a fixed exchange ratio stock deal, the target receives a fixed number of acquirer shares — not a fixed dollar amount. If the acquirer\'s stock falls, the target shareholders receive less value. The acquirer\'s existing shareholders are also diluted by the new shares issued. Both parties are exposed.',
  },
  {
    id: 9,
    category: 'M&A',
    question: 'A termination fee (break-up fee) in an M&A agreement is typically paid by:',
    options: [
      'The acquirer if it walks away from a signed deal',
      'The target if it accepts a superior proposal or its board withdraws recommendation',
      'The investment banks if the deal fails',
      'The target if regulatory approval is denied',
    ],
    correctIndex: 1,
    explanation:
      'A standard break-up (termination) fee is paid by the target to the acquirer if the target\'s board withdraws its recommendation or accepts a competing offer. The reverse termination fee (paid by the acquirer) is a separate concept. Break-up fees typically range from 2–4% of deal value.',
  },
  // LBO
  {
    id: 10,
    category: 'LBO',
    question:
      'A PE firm acquires a company for $600M at 6x EV/EBITDA with 60% debt financing. How much equity did the PE firm invest?',
    options: ['$360M', '$240M', '$180M', '$300M'],
    correctIndex: 1,
    explanation:
      'Purchase price = $600M. Debt = 60% × $600M = $360M. Equity = 40% × $600M = $240M. The firm leveraged its investment — putting in $240M of equity to control a $600M asset. If the business is sold for $800M after debt paydown, the equity return is amplified.',
  },
  {
    id: 11,
    category: 'LBO',
    question:
      'Which of the following is the most important metric lenders focus on when assessing debt service capacity in an LBO?',
    options: [
      'Revenue growth rate',
      'EBITDA and EBITDA margins',
      'Net Income',
      'Book value of assets',
    ],
    correctIndex: 1,
    explanation:
      'EBITDA is the primary metric for debt capacity because it approximates cash available to service debt (before interest, taxes, and non-cash charges). Lenders use leverage ratios like Total Debt/EBITDA and coverage ratios like EBITDA/Interest to set limits and test covenants.',
  },
  {
    id: 12,
    category: 'LBO',
    question: 'All else being equal, which of the following actions would most directly increase IRR in an LBO?',
    options: [
      'Increasing the purchase (entry) multiple',
      'Increasing transaction fees',
      'Paying down debt faster using excess FCF',
      'Keeping EBITDA flat over the hold period',
    ],
    correctIndex: 2,
    explanation:
      'Faster debt paydown increases equity value (same EV, less owed to lenders). This amplifies the equity return and improves IRR. Higher entry multiples and fees increase the equity invested, hurting returns. Flat EBITDA means no EBITDA growth contribution to the exit value.',
  },
];
