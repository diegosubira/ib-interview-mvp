export interface CaseStudy {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  difficulty: 'Intermediate' | 'Advanced';
  context: string;
  data: string[];
  solution: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: 'Project Apex',
    subtitle: 'LBO Analysis — Aerospace Components Manufacturer',
    category: 'LBO',
    difficulty: 'Intermediate',
    context:
      'Apex Capital Partners is evaluating a leveraged buyout of Apex Industrial, a manufacturer of precision components for the aerospace and defense sector. The company has a strong track record of recurring revenue driven by long-term OEM contracts and significant aftermarket servicing income (40% of revenue). Management has identified $8M in annual cost synergies through operational restructuring achievable within 18 months of acquisition. The firm is targeting a 5-year hold period with an exit to a strategic buyer in the defense sector.',
    data: [
      '2024E Revenue: $180M | EBITDA Margin: 22% → EBITDA: $39.6M',
      'Entry EV/EBITDA Multiple: 8.5x → Purchase Price: ~$337M',
      'Financing Structure: 55% Senior Secured Debt + 5% Mezzanine + 40% Equity',
      'Equity Invested by Sponsor: ~$135M',
      'Assumed Annual EBITDA Growth: 8% per year (organic + cost synergies)',
      'Annual FCF available for debt repayment: ~$18M/year (post interest)',
      'Exit Assumption: Year 5, at 9.0x EV/EBITDA multiple',
      'Effective Tax Rate: 25%',
    ],
    solution:
      'Step 1 — Year 5 EBITDA: $39.6M × (1.08)^5 = approximately $58.2M\n\nStep 2 — Exit Enterprise Value: 9.0x × $58.2M = $523.8M\n\nStep 3 — Debt at Exit: Initial debt = ~$202M (60% of $337M). Annual paydown = ~$18M × 5 years = $90M. Remaining debt at exit ≈ $112M\n\nStep 4 — Exit Equity Proceeds: $523.8M – $112M = $411.8M\n\nStep 5 — Returns:\n• MOIC = $411.8M / $135M ≈ 3.05x\n• IRR ≈ 25% (3x over 5 years approximates 25% IRR)\n\nConclusion: This deal meets Apex Capital\'s return threshold of 20%+ IRR and 2.5x+ MOIC. Key value drivers are EBITDA growth (8%/yr) and multiple expansion (8.5x entry → 9.0x exit). Sensitivity analysis should be run on exit multiple (7x–10x) and growth rate (5%–10%).',
  },
  {
    id: 2,
    title: 'Project Summit',
    subtitle: 'M&A Accretion/Dilution — SaaS Platform Acquisition',
    category: 'M&A',
    difficulty: 'Advanced',
    context:
      'Summit Corp (NYSE: SMMT), a diversified industrials conglomerate with a growing technology division, is evaluating the acquisition of Vertex Analytics, a B2B SaaS platform providing real-time supply chain analytics. Summit believes Vertex will accelerate its digital transformation and provide cross-sell opportunities to its existing 2,000+ enterprise clients. The deal will be financed with a mix of Summit stock and new senior debt. The Board has requested an accretion/dilution analysis for Year 1 and Year 2 (with synergies).',
    data: [
      'Summit Corp: Market Cap $5.0B | Net Income $250M | Diluted Shares: 100M | Stock Price: $50',
      'Summit Corp Standalone EPS: $250M / 100M = $2.50 | P/E: 20x',
      'Vertex Analytics: Net Income $40M | Agreed Purchase Price: $1.0B (25x P/E)',
      'Financing Mix: 50% Stock ($500M) + 50% Senior Debt ($500M at 5% interest rate)',
      'New Summit Shares Issued: $500M / $50 per share = 10M new shares',
      'Annual Interest Expense on Debt: $500M × 5% = $25M | After-tax (25% tax): $18.75M',
      'Expected Revenue Synergies: $20M pre-tax by Year 2 (50% probability → credit $10M)',
      'Expected Cost Synergies: $15M pre-tax by Year 2 (100% probability)',
      'Combined synergies after tax (Year 2): ($10M + $15M) × (1 – 25%) = $18.75M',
    ],
    solution:
      'Year 1 Analysis (No Synergies):\n\nCombined Net Income = $250M (Summit) + $40M (Vertex) – $18.75M (after-tax interest) = $271.25M\nNew Share Count = 100M + 10M = 110M shares\nPro Forma EPS = $271.25M / 110M = $2.47\nStandalone EPS = $2.50\nResult: DILUTIVE by ~$0.03/share (~1.2%) in Year 1\n\nThe deal is dilutive because: (a) the target\'s earnings yield is 1/25x = 4.0%, below the 5% cost of debt on the debt tranche, and (b) issuing stock at 20x P/E to acquire a target at 25x P/E is inherently dilutive.\n\nYear 2 Analysis (With Synergies):\n\nCombined Net Income = $271.25M + $18.75M (synergies after tax) = $290M\nPro Forma EPS = $290M / 110M = $2.64\nResult: ACCRETIVE by $0.14/share (~5.6%) vs. standalone $2.50\n\nConclusion: The deal is modestly dilutive in Year 1 but accretive in Year 2 once synergies are realized. Management should communicate this timeline clearly to shareholders. Key risk: revenue synergies ($10M credit) are uncertain — if unrealized, Year 2 accretion narrows to ~2%.',
  },
  {
    id: 3,
    title: 'Project Vista',
    subtitle: 'Stock Pitch — Long Thesis: Tech-Enabled Healthcare',
    category: 'Stock Pitch',
    difficulty: 'Advanced',
    context:
      'You are a junior analyst at a long/short equity fund. Your PM has asked you to present a 5-minute stock pitch on Guardant Health (GH), a liquid biopsy company developing blood-based cancer screening tests. The company recently launched Shield, an FDA-approved colorectal cancer screening test, with a large addressable market in early cancer detection. The thesis is a 12–18 month long with a 40% upside target. You must cover: investment thesis, key drivers, valuation, and primary risks.',
    data: [
      'Stock: Guardant Health (GH) | Current Price: ~$28 | Market Cap: ~$3.0B',
      'Revenue 2024E: $700M (+30% YoY) | Gross Margin: ~65% | EBITDA: ~-$250M (not yet profitable)',
      'Shield TAM: ~25M annual colorectal screenings in the US alone; current penetration <1%',
      'Key Catalyst: CMS approved Shield at $512/test reimbursement in 2024 — major de-risking event',
      'Comparable: Exact Sciences (EXAS) — Cologuard test reached ~15% penetration, valued at ~$7B EV',
      'Net Cash: ~$1.2B | No near-term financing risk | Runway through profitability',
      'Bull Case Price Target: $39 (+40%) | Base Case: $32 (+15%) | Bear Case: $18 (-35%)',
      'Key Catalyst Timeline: Q3/Q4 2025 Shield ramp data + Infinity multi-cancer trial readout H1 2026',
    ],
    solution:
      'INVESTMENT THESIS (3 pillars):\n\n1. Massive Underpenetrated TAM with De-Risked Reimbursement\nShield targets ~25M Americans due for colorectal screening annually. With CMS approval and $512/test reimbursement secured, the commercial ramp is now a sales execution story, not a regulatory one. Even 5% penetration = 1.25M tests/year × $512 = $640M revenue from Shield alone.\n\n2. Exact Sciences as a Valuation Anchor\nEXAS grew to $4B+ revenue post-CMS approval for Cologuard. Applying a 20% discount to GH (earlier stage) vs. EXAS 2026E multiple of ~3.5x EV/Revenue implies EV of ~$4–5B vs. today\'s ~$2.8B EV — ~50–75% upside.\n\n3. Platform Optionality Not Priced In\nGuardant\'s Reveal (MRD monitoring) and Infinity (multi-cancer detection) programs represent significant upside not in current consensus. Positive Infinity data in 2025–2026 could re-rate the stock to a platform valuation.\n\nVALUATION:\n• 2026E Revenue: $1.1B (consensus) | Target EV/Revenue: 3.0x = $3.3B EV\n• Add net cash $1.2B → Equity Value ~$4.5B → ~$41/share (+46%)\n• Price Target: $39 (discount for execution risk)\n\nKEY RISKS:\n1. Commercial Ramp Risk: Physician adoption slower than expected vs. colonoscopy standard of care\n2. Competitive Risk: EXAS launches competing liquid biopsy; pricing pressure emerges\n3. Cash Burn: Continued losses pressure sentiment despite runway\n4. Reimbursement: CMS rate review in 2026 could reduce per-test economics\n\nCATALYSTS:\n• Q3/Q4 2025: Shield monthly volume trajectory\n• H1 2026: Infinity multi-cancer detection trial readout\n• First quarterly revenue beat + raised guidance',
  },
];
