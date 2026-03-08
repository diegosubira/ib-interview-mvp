export type Topic = 'accounting' | 'valuation' | 'ma' | 'lbo';

export interface Question {
  id: number;
  question: string;
  answer: string;
}

export const topicLabels: Record<Topic, string> = {
  accounting: 'Accounting',
  valuation: 'Valuation',
  ma: 'M&A',
  lbo: 'LBO',
};

export const questions: Record<Topic, Question[]> = {
  accounting: [
    {
      id: 1,
      question: 'Walk me through the impact of $10 of depreciation on the three financial statements.',
      answer:
        'Income Statement: Depreciation is a non-cash operating expense. Pre-tax Income falls by $10, taxes decrease by $4 (40% rate), so Net Income falls by $6. Cash Flow Statement: Start with Net Income down $6, add back $10 depreciation (non-cash), so Cash from Operations is up $4 (the tax savings). Balance Sheet: PP&E drops by $10, Cash increases by $4. Total assets fall by $6. Retained Earnings also falls by $6 — both sides balance.',
    },
    {
      id: 2,
      question: 'What are deferred tax assets (DTAs) and deferred tax liabilities (DTLs)? Give an example of each.',
      answer:
        'A DTA arises when you pay taxes before recognizing the related expense on the income statement. Example: warranty reserves — you expense warranties when products are sold, but the IRS lets you deduct them only when paid, so you prepay taxes, creating a DTA. A DTL arises when you defer taxes to a future period. Example: accelerated depreciation for tax (MACRS) vs. straight-line for GAAP — you pay less tax now but more later, creating a DTL.',
    },
    {
      id: 3,
      question: 'How does an increase in accounts receivable affect the cash flow statement?',
      answer:
        'An increase in A/R is a use of cash and appears as a negative adjustment in the operating section of the cash flow statement. Revenue was recognized on the income statement, but cash has not yet been collected. Under the indirect method, you subtract the increase in A/R from net income to get cash from operations.',
    },
    {
      id: 4,
      question: 'What is goodwill and how is it created in an acquisition?',
      answer:
        'Goodwill is an intangible asset created when a company is acquired at a price above the fair market value of its identifiable net assets (assets minus liabilities). It represents the premium paid for brand value, customer relationships, synergies, and other intangibles that cannot be separately identified. Under GAAP, goodwill is not amortized but is tested annually for impairment. Under IFRS, companies may amortize goodwill.',
    },
    {
      id: 5,
      question: 'What is the difference between cash-basis and accrual accounting?',
      answer:
        'Cash-basis accounting records revenue and expenses only when cash is received or paid. Accrual accounting records revenue when earned and expenses when incurred, regardless of cash movement. Most companies above a certain revenue threshold must use accrual accounting under GAAP. Accrual gives a more accurate picture of financial health — which is why all public companies use it.',
    },
    {
      id: 6,
      question: 'How does buying $50 of inventory on credit affect the three financial statements?',
      answer:
        'Income Statement: No immediate impact — inventory is an asset purchase, not an expense. Cash Flow Statement: No cash impact yet since you have not paid. Balance Sheet: Inventory (asset) rises by $50; Accounts Payable (liability) rises by $50. When inventory is eventually sold, COGS increases on the income statement, Net Income falls, and Inventory decreases on the Balance Sheet.',
    },
    {
      id: 7,
      question: 'A company issues $200M of 5% convertible notes. Walk me through the impact on all three financial statements at issuance and when the notes are converted.',
      answer:
        'At issuance — Income Statement: No impact. Cash Flow Statement: +$200M inflow in financing activities. Balance Sheet: Cash +$200M, Convertible Debt +$200M.\n\nDuring hold (annual): Interest expense of $10M (5% × $200M) flows through the income statement, reducing Net Income by ~$7.5M after-tax (25% rate). On the cash flow statement, $10M cash interest payment reduces operating cash flow.\n\nAt conversion: Cash Flow Statement: No cash movement (non-cash). Balance Sheet: Convertible Debt −$200M; Common Stock + APIC increases by $200M (or implied equity value). No P&L impact unless conversion price differs significantly.\n\nKey nuance: Under US GAAP ASC 470, certain convertibles bifurcate the debt and equity components, creating a debt discount that is amortized as additional interest expense — increasing the effective interest rate above the stated 5% coupon.',
    },
  ],
  valuation: [
    {
      id: 1,
      question: 'What is the difference between Enterprise Value and Equity Value?',
      answer:
        'Enterprise Value (EV) is the total value of the business available to all capital providers — debt holders, preferred shareholders, and equity holders. Equity Value (Market Cap) is the value attributable only to common equity shareholders. The bridge: EV = Equity Value + Debt + Preferred Stock + Minority Interest – Cash. EV is capital-structure neutral, making it ideal for comparing companies with different leverage profiles.',
    },
    {
      id: 2,
      question: 'Why do we use EV/EBITDA as a valuation multiple instead of P/E?',
      answer:
        'EV/EBITDA is capital-structure neutral — EV is in the numerator and EBITDA (before interest) is in the denominator, so leverage does not distort the multiple. P/E uses Net Income, which is after interest, making it hard to compare companies with different debt levels. EBITDA also strips out tax rate differences and depreciation policy differences, enabling more apples-to-apples comparisons across companies.',
    },
    {
      id: 3,
      question: 'Walk me through a DCF analysis.',
      answer:
        'Step 1 — Project Free Cash Flows: FCF = EBIT × (1 – tax rate) + D&A – CapEx – Change in Working Capital, for 5–10 years. Step 2 — Calculate Terminal Value: either using a perpetuity growth rate [TV = FCF × (1+g) / (WACC – g)] or an exit multiple on EBITDA. Step 3 — Discount everything back to today using WACC. Step 4 — Sum PV of FCFs + PV of Terminal Value = Enterprise Value. Subtract net debt to get Equity Value; divide by diluted shares for intrinsic share price.',
    },
    {
      id: 4,
      question: 'What are the three main valuation methodologies and when do you use each?',
      answer:
        '1) DCF (Intrinsic Value): Best for stable, predictable cash flow businesses. Most theoretically sound but most sensitive to assumptions. 2) Comparable Company Analysis (Public Comps): Uses market multiples of publicly traded peers. Fast and market-based, but affected by sentiment. 3) Precedent Transactions (Deal Comps): Uses multiples from past M&A deals; includes a control premium, so typically the highest valuation. In practice, bankers run all three and triangulate a valuation range.',
    },
    {
      id: 5,
      question: 'How do you calculate WACC and what does it represent?',
      answer:
        'WACC = (E/V) × Re + (D/V) × Rd × (1 – Tax Rate), where E = Equity Value, D = Debt, V = E + D, Re = Cost of Equity, Rd = pre-tax Cost of Debt. Cost of equity is calculated with CAPM: Re = Rf + β × (Rm – Rf). Debt is tax-deductible, so we use the after-tax cost. WACC is the blended required rate of return for all capital providers — the minimum return the business must generate to create value.',
    },
    {
      id: 6,
      question: 'Why might a company trade at a premium or discount to its peers on EV/EBITDA?',
      answer:
        'Premium drivers: higher revenue growth, stronger EBITDA margins, better competitive moat, lower cyclicality, large-cap liquidity premium, or superior management. Discount drivers: lower growth, higher leverage, customer concentration, regulatory risk, weaker margins, or execution risk. In M&A, a target often trades at a discount because it is underperforming standalone, and the acquirer believes synergies can unlock the gap.',
    },
    {
      id: 7,
      question: 'How do you handle circularity in a WACC calculation within a DCF model? Why does it exist and what are the three ways to resolve it?',
      answer:
        'Circularity exists because WACC requires market-value weights (E/V, D/V), but market equity value depends on the DCF output, which itself uses WACC as the discount rate — a self-referential loop.\n\nThree resolution methods:\n\n1) Iterative approach: Start with a WACC estimate → run DCF → update equity value → recalculate weights → update WACC → repeat until convergence. Excel\'s circular reference solver (Tools → Iteration) handles this automatically. Typically converges in 5–10 iterations.\n\n2) Target capital structure: Most common in practice. Use the company\'s stated target D/E ratio or the industry average capital structure rather than current market weights. Avoids the circular dependency entirely.\n\n3) Adjusted Present Value (APV): Sidestep the problem by discounting unlevered FCFs at the unlevered cost of equity (Ku), then adding the present value of the debt tax shield separately. PV(Tax Shield) = Tax Rate × Debt for perpetual debt. Preferred in highly leveraged transactions (LBOs) where capital structure changes significantly over time.',
    },
  ],
  ma: [
    {
      id: 1,
      question: 'What does it mean for an acquisition to be accretive or dilutive, and why does it matter?',
      answer:
        'A deal is accretive if the acquirer\'s EPS increases post-acquisition, and dilutive if EPS decreases. The key driver: if the target\'s earnings yield (EPS / price paid) exceeds the acquirer\'s cost of financing the deal, the deal is accretive. It matters because it signals immediate value creation for shareholders. Note: a dilutive deal can still create long-term value if synergies more than offset the initial dilution.',
    },
    {
      id: 2,
      question: 'What are synergies? What are the types and how are they valued?',
      answer:
        'Synergies are value created by combining two companies that neither could achieve alone. Revenue synergies: cross-selling, expanded distribution, pricing power — harder to achieve, typically given 50% credit. Cost synergies: headcount reduction, procurement savings, facility closures — easier to quantify, typically given full credit. To value them: project annual synergy savings, apply an appropriate multiple (e.g., EV/EBITDA of the acquirer), and present-value the result. Acquirers often "pay away" some synergies via the purchase premium.',
    },
    {
      id: 3,
      question: 'What is the difference between a stock deal and a cash deal from the acquirer\'s perspective?',
      answer:
        'In a cash deal, the acquirer uses cash on hand or raises debt to fund the purchase. EPS accretion/dilution depends on the target\'s earnings yield vs. the after-tax cost of debt. Sellers receive certainty of value. In a stock deal, the acquirer issues new shares as currency. If the acquirer\'s stock is overvalued, stock is a cheaper currency. Existing shareholders are diluted, and sellers bear the risk that the acquirer\'s stock price falls post-announcement.',
    },
    {
      id: 4,
      question: 'What are the main strategic reasons companies pursue M&A?',
      answer:
        '1) Revenue synergies — new customers, products, or geographies. 2) Cost synergies — consolidate operations and reduce overhead. 3) Acquire technology or talent faster than building internally. 4) Enter new markets or diversify the business. 5) Defensive consolidation — preempt competitors from acquiring the same target. 6) Financial engineering — use debt tax shield or improve capital structure. 7) Roll-up strategy — acquire many small players in a fragmented market to build scale and pricing power.',
    },
    {
      id: 5,
      question: 'What is a merger of equals versus a traditional acquisition?',
      answer:
        'A merger of equals is a combination of two similarly-sized companies where neither is clearly the acquirer. Typically structured as a stock-for-stock deal, with shared governance (co-CEOs, split boards). The premium paid is usually smaller. A traditional acquisition is when one company (acquirer) buys another (target) at a control premium, and the acquirer\'s management runs the combined entity. True mergers of equals are rare — most "mergers" are de facto acquisitions.',
    },
    {
      id: 6,
      question: 'What is a fairness opinion in an M&A transaction?',
      answer:
        'A fairness opinion is a professional assessment by an investment bank that the financial terms of a transaction are fair, from a financial point of view, to the shareholders of one party. The target\'s board typically requests it to fulfill their fiduciary duty and protect against shareholder lawsuits. The bank runs standard valuation analyses (DCF, public comps, precedent transactions) and concludes whether the deal price falls within a reasonable range of fair value.',
    },
    {
      id: 7,
      question: 'What is a PIK (Payment-in-Kind) toggle note? When would a PE sponsor use one in an LBO, and what are the risks?',
      answer:
        'A PIK toggle note is a hybrid debt instrument that gives the borrower the option to pay interest either in cash ("cash pay") or by issuing additional debt ("PIK" — adding to principal). The toggle feature allows the sponsor to switch between modes depending on cash flow availability.\n\nWhen used: PE sponsors use PIK toggles in high-leverage LBOs where near-term FCF is tight. By toggling to PIK when cash is constrained, the company avoids cash interest payments during ramp-up or integration periods, preserving liquidity for operations or debt paydown on senior tranches.\n\nRisks: (1) Compounding principal — PIK interest accrues, increasing the outstanding principal and future interest burden (negative amortization). (2) Signals distress — toggling to PIK is often interpreted by the market as a sign of financial stress. (3) Higher cost — PIK notes carry a higher coupon than cash-pay debt (200–300bps premium) to compensate lenders for deferred payment. (4) Covenant complexity — PIK notes often include incurrence covenants restricting additional debt issuance.',
    },
  ],
  lbo: [
    {
      id: 1,
      question: 'Why does leverage increase returns in an LBO?',
      answer:
        'Leverage amplifies equity returns because the PE sponsor funds a large portion of the purchase price with debt, minimizing the equity invested. During the hold period, FCF is used to pay down debt. At exit, debt is repaid first — the remaining value flows to equity. Returns are boosted by three factors: 1) EBITDA growth raises enterprise value at exit, 2) debt paydown increases equity value (same EV, less owed to creditors), and 3) multiple expansion if the exit multiple exceeds the entry multiple. Less equity in = higher IRR on the same absolute dollar gain.',
    },
    {
      id: 2,
      question: 'Walk me through the structure of a basic LBO model.',
      answer:
        'Step 1 — Sources & Uses: Determine how much equity, senior debt, and sub-debt is needed. Uses = purchase price + transaction fees. Step 2 — Operating Model: Project revenue, EBITDA, D&A, CapEx, and working capital changes for 5 years. Step 3 — Debt Schedule: Model interest expense and annual debt paydown using free cash flow. Step 4 — Exit: Apply an exit multiple to Year 5 EBITDA for Enterprise Value; subtract remaining debt to get equity proceeds. Step 5 — Returns: Calculate IRR and MOIC on the equity invested at entry.',
    },
    {
      id: 3,
      question: 'What makes a good LBO candidate?',
      answer:
        '1) Stable, predictable, and strong free cash flows to service debt. 2) Low existing leverage — room to lever up. 3) Defensible market position and competitive moat. 4) Clear operational improvement opportunities (margin expansion, cost cuts, pricing). 5) Asset-light model or tangible assets usable as collateral. 6) Clear exit path — strategic acquirers, PE sponsors, or public markets. 7) Non-cyclical, recession-resistant industry. 8) Strong management team aligned with PE ownership.',
    },
    {
      id: 4,
      question: 'What are the three ways value is created in an LBO?',
      answer:
        '1) EBITDA Growth: Revenue growth and margin improvement raise exit EBITDA, directly increasing enterprise value at a given exit multiple. 2) Debt Paydown: As FCF retires debt, equity value rises — the same enterprise value is split less with creditors. 3) Multiple Expansion: If the company exits at a higher EV/EBITDA multiple than the entry multiple, enterprise value increases without any operational improvement. Sponsors target entry at a discount (e.g., distressed, carve-outs) and exit at a premium after improvements.',
    },
    {
      id: 5,
      question: 'What is the difference between IRR and MOIC, and why do PE firms use both?',
      answer:
        'IRR (Internal Rate of Return) is the annualized return on equity invested — it accounts for the time value of money and penalizes slower returns. MOIC (Multiple on Invested Capital) is the total cash-on-cash return: exit proceeds ÷ equity invested, regardless of time. PE firms use both because they tell different stories: a 3x MOIC in 2 years (very high IRR ~73%) vs. a 3x MOIC in 7 years (much lower IRR ~17%) are fundamentally different deals. MOIC shows absolute dollar returns; IRR captures the speed and efficiency of those returns.',
    },
    {
      id: 6,
      question: 'What is a dividend recapitalization?',
      answer:
        'A dividend recap is when a PE-backed company takes on additional debt and uses the proceeds to pay a special dividend to the PE sponsor. It allows the sponsor to return capital to LPs and crystallize gains without fully exiting the investment. The benefit: it improves IRR by accelerating cash returns to equity. The risk: it increases the company\'s leverage and financial fragility. Div recaps are typically done when the company is performing well and credit markets are favorable. LPs generally view them positively since they de-risk the investment.',
    },
    {
      id: 7,
      question: 'Run a paper LBO: Acquire a company for $1B (10x $100M EBITDA), 60% debt / 40% equity. EBITDA grows to $150M over 5 years. FCF of $30M/yr pays down debt. Exit at 10x. What is the MOIC and approximate IRR?',
      answer:
        'Entry: Purchase price $1B → Debt $600M, Equity $400M.\n\nDebt at exit: $600M − ($30M × 5 years) = $450M remaining.\n\nExit: EBITDA $150M × 10x = $1.5B EV. Exit equity = $1.5B − $450M = $1.05B.\n\nReturns: MOIC = $1.05B / $400M = 2.6x. IRR ≈ 21% (rule of thumb: 2x in 5 yrs ≈ 15%, 3x ≈ 25%, so 2.6x ≈ 21%).\n\nValue creation breakdown: (1) EBITDA growth $100M→$150M added $500M to EV; (2) $150M debt paydown converted to equity; (3) neutral multiple (10x in/out). Multiple expansion or faster paydown would have pushed IRR above 25%.',
    },
  ],
};
