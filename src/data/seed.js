// Cortivo AI — Seed Data
// Based on Cortivo_AI_Seed_Data.md with realistic Indian flex workspace financials

export const competitors = [
  {
    id: 'awfis',
    name: 'Awfis',
    fullName: 'Awfis Space Solutions Ltd',
    status: 'listed',
    ticker: 'BSE: AWFIS',
    listedSince: 'May 2024',
    hq: 'Mumbai',
    tier: 1,
    color: '#3B82F6',
    colorGradient: 'linear-gradient(135deg, #3B82F6, #1D4ED8)',
    initial: 'A',
  },
  {
    id: 'wework',
    name: 'WeWork India',
    fullName: 'WeWork India Management Pvt Ltd',
    status: 'drhp',
    ticker: 'DRHP Filed Jan 2025',
    listedSince: null,
    hq: 'Bengaluru',
    tier: 1,
    color: '#10B981',
    colorGradient: 'linear-gradient(135deg, #10B981, #047857)',
    initial: 'W',
  },
  {
    id: 'indiqube',
    name: 'IndiQube',
    fullName: 'IndiQube Spaces Ltd',
    status: 'listed',
    ticker: 'BSE: INDIQUBE',
    listedSince: 'July 2025',
    hq: 'Bengaluru',
    tier: 1,
    color: '#F59E0B',
    colorGradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    initial: 'I',
  },
];

export const smartworks = {
  id: 'smartworks',
  name: 'Smartworks',
  fullName: 'Smartworks Coworking Spaces Limited',
  status: 'listed',
  ticker: 'BSE: SMARTWORKS',
  hq: 'Gurugram',
  founder: 'Neetish Sarda (Founder & MD)',
  cofounder: 'Harsh Binani (Co-founder)',
  color: '#C9A84C',
  initial: 'S',
};

export const quarters = ['Q1 FY25','Q2 FY25','Q3 FY25','Q4 FY25','Q1 FY26','Q2 FY26','Q3 FY26','Q4 FY26'];
export const fiscalYears = ['FY25','FY26'];

// Quarterly financial data [Q1FY25..Q4FY26]
export const financials = {
  smartworks: {
    revenue:       [198, 212, 226, 241, 255, 271, 289, 310],
    ebitda:        [22,  27,  31,  36,  38,  43,  49,  56],
    ebitdaMargin:  [11.1,12.7,13.7,14.9,14.9,15.9,17.0,18.1],
    netProfit:     [-8,  -3,   2,   7,   9,  14,  19,  26],
    occupancy:     [78.2,79.8,81.4,83.1,83.8,84.2,84.9,85.6],
    arpu:          [12400,12650,12800,13100,13200,13450,13700,14100],
    centers:       [38,  40,  42,  45,  47,  49,  52,  56],
    cities:        [14,  14,  15,  16,  17,  17,  18,  19],
    seats:         [32500,34200,36100,38400,40100,42300,44800,47600],
    capex:         [42,  48,  55,  61,  52,  58,  65,  72],
  },
  awfis: {
    revenue:       [302, 321, 338, 359, 348, 362, 373, 392],
    ebitda:        [36,  42,  47,  54,  49,  54,  58,  67],
    ebitdaMargin:  [11.9,13.1,13.9,15.0,14.1,14.9,15.5,17.1],
    netProfit:     [5,   10,  14,  21,  16,  22,  26,  34],
    occupancy:     [74.8,75.6,76.3,77.1,77.5,78.2,78.8,79.4],
    arpu:          [11200,11350,11500,11700,11800,11950,12100,12400],
    centers:       [186, 192, 198, 208, 215, 222, 230, 243],
    cities:        [16,  16,  17,  17,  17,  18,  18,  19],
    seats:         [58200,60800,63500,67000,69500,72400,75800,80200],
    capex:         [78,  85,  92,  105, 88,  95,  102, 115],
  },
  wework: {
    revenue:       [468, 492, 518, 542, 555, 578, 602, 635],
    ebitda:        [56,  64,  73,  81,  78,  86,  96,  108],
    ebitdaMargin:  [12.0,13.0,14.1,14.9,14.1,14.9,15.9,17.0],
    netProfit:     [-12,  2,   8,  18,  14,  22,  31,  42],
    occupancy:     [76.2,77.8,79.1,80.5,81.2,82.1,83.4,84.2],
    arpu:          [14800,15100,15350,15600,15800,16100,16400,16800],
    centers:       [60,  62,  64,  68,  70,  72,  74,  78],
    cities:        [10,  10,  10,  10,  11,  11,  12,  12],
    seats:         [108000,110500,112800,114000,116200,118500,121000,124500],
    capex:         [65,  72,  78,  85,  82,  90,  98,  110],
  },
  indiqube: {
    revenue:       [105, 112, 121, 132, 138, 148, 158, 172],
    ebitda:        [11,  13,  16,  20,  19,  22,  26,  31],
    ebitdaMargin:  [10.5,11.6,13.2,15.2,13.8,14.9,16.5,18.0],
    netProfit:     [-5,  -2,   1,   6,   4,   8,  12,  18],
    occupancy:     [80.1,81.5,82.8,83.6,84.1,84.8,85.5,86.2],
    arpu:          [10800,10950,11100,11300,11400,11600,11800,12100],
    centers:       [92,  96,  100, 106, 108, 110, 113, 118],
    cities:        [8,   8,   9,   9,   10,  10,  11,  11],
    seats:         [28500,30200,32000,34500,36000,37800,39500,42000],
    capex:         [32,  36,  42,  48,  40,  45,  50,  58],
  },
};

export const annualData = {
  smartworks: { fy25: { revenue: 877, ebitda: 116, ebitdaMargin: 13.2, netProfit: -2, debt: 320, cash: 85, capex: 206 }, fy26: { revenue: 1125, ebitda: 186, ebitdaMargin: 16.5, netProfit: 68, debt: 285, cash: 142, capex: 247 }},
  awfis:      { fy25: { revenue: 1320, ebitda: 179, ebitdaMargin: 13.6, netProfit: 50, debt: 480, cash: 210, capex: 360 }, fy26: { revenue: 1475, ebitda: 228, ebitdaMargin: 15.5, netProfit: 98, debt: 425, cash: 275, capex: 400 }},
  wework:     { fy25: { revenue: 2020, ebitda: 274, ebitdaMargin: 13.6, netProfit: 16, debt: 650, cash: 340, capex: 300 }, fy26: { revenue: 2370, ebitda: 368, ebitdaMargin: 15.5, netProfit: 109, debt: 580, cash: 420, capex: 380 }},
  indiqube:   { fy25: { revenue: 470, ebitda: 60, ebitdaMargin: 12.8, netProfit: 0, debt: 180, cash: 65, capex: 158 }, fy26: { revenue: 616, ebitda: 98, ebitdaMargin: 15.9, netProfit: 42, debt: 155, cash: 95, capex: 193 }},
};

export const shareholding = {
  awfis:     { promoter: [28.4, 27.8], fii: [18.2, 19.1], dii: [22.6, 23.4], public: [30.8, 29.7] },
  indiqube:  { promoter: [52.1, 51.8], fii: [8.4, 9.2], dii: [14.3, 15.1], public: [25.2, 23.9] },
  smartworks:{ promoter: [42.6, 42.1], fii: [14.8, 15.6], dii: [19.2, 20.1], public: [23.4, 22.2] },
};

// Document library
export const documents = [
  // Awfis
  { id: 'd1',  competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q1 FY25', source: 'BSE', status: 'ready', uploadDate: '2024-08-12' },
  { id: 'd2',  competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q1 FY25', source: 'BSE', status: 'ready', uploadDate: '2024-08-10' },
  { id: 'd3',  competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q2 FY25', source: 'BSE', status: 'ready', uploadDate: '2024-11-15' },
  { id: 'd4',  competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q2 FY25', source: 'BSE', status: 'ready', uploadDate: '2024-11-14' },
  { id: 'd5',  competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q3 FY25', source: 'BSE', status: 'ready', uploadDate: '2025-02-10' },
  { id: 'd6',  competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q3 FY25', source: 'BSE', status: 'ready', uploadDate: '2025-02-09' },
  { id: 'd7',  competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q4 FY25', source: 'BSE', status: 'ready', uploadDate: '2025-05-12' },
  { id: 'd8',  competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q4 FY25', source: 'BSE', status: 'ready', uploadDate: '2025-05-11' },
  { id: 'd9',  competitor: 'awfis', type: 'Annual Report',      quarter: 'FY25',    source: 'BSE', status: 'ready', uploadDate: '2025-06-01' },
  { id: 'd10', competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q1 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-08-14' },
  { id: 'd11', competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q1 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-08-13' },
  { id: 'd12', competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q2 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-11-18' },
  { id: 'd13', competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q2 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-11-17' },
  { id: 'd14', competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q3 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-02-12' },
  { id: 'd15', competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q3 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-02-11' },
  { id: 'd16', competitor: 'awfis', type: 'Concall Transcript', quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-09' },
  { id: 'd17', competitor: 'awfis', type: 'Quarterly Results',  quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-08' },
  { id: 'd18', competitor: 'awfis', type: 'Annual Report',      quarter: 'FY26',    source: 'BSE', status: 'ready', uploadDate: '2026-05-10' },
  { id: 'd19', competitor: 'awfis', type: 'Investor Presentation', quarter: 'Q4 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-05-09' },
  { id: 'd20', competitor: 'awfis', type: 'Shareholding Pattern', quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-08' },
  // WeWork India
  { id: 'd21', competitor: 'wework', type: 'Annual Report',      quarter: 'FY24',    source: 'Tofler', status: 'ready', uploadDate: '2024-09-15' },
  { id: 'd22', competitor: 'wework', type: 'Annual Report',      quarter: 'FY25',    source: 'Tofler', status: 'ready', uploadDate: '2025-08-20' },
  { id: 'd23', competitor: 'wework', type: 'DRHP / SEBI Filing', quarter: 'FY25',    source: 'SEBI',   status: 'ready', uploadDate: '2025-02-05' },
  { id: 'd24', competitor: 'wework', type: 'Concall Transcript', quarter: 'Q1 FY26', source: 'Company Website', status: 'ready', uploadDate: '2025-08-22' },
  { id: 'd25', competitor: 'wework', type: 'Concall Transcript', quarter: 'Q2 FY26', source: 'Company Website', status: 'ready', uploadDate: '2025-11-20' },
  { id: 'd26', competitor: 'wework', type: 'Concall Transcript', quarter: 'Q3 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-02-18' },
  { id: 'd27', competitor: 'wework', type: 'Concall Transcript', quarter: 'Q4 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-05-13' },
  { id: 'd28', competitor: 'wework', type: 'Annual Report',      quarter: 'FY26',    source: 'Tofler', status: 'ready', uploadDate: '2026-05-14' },
  { id: 'd29', competitor: 'wework', type: 'Investor Presentation', quarter: 'Q4 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-05-13' },
  { id: 'd30', competitor: 'wework', type: 'Press Release',      quarter: 'Q4 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-05-14' },
  // IndiQube
  { id: 'd31', competitor: 'indiqube', type: 'Annual Report',      quarter: 'FY25',    source: 'Tofler', status: 'ready', uploadDate: '2025-09-01' },
  { id: 'd32', competitor: 'indiqube', type: 'Concall Transcript', quarter: 'Q1 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-08-20' },
  { id: 'd33', competitor: 'indiqube', type: 'Quarterly Results',  quarter: 'Q1 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-08-19' },
  { id: 'd34', competitor: 'indiqube', type: 'Concall Transcript', quarter: 'Q2 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-11-22' },
  { id: 'd35', competitor: 'indiqube', type: 'Quarterly Results',  quarter: 'Q2 FY26', source: 'BSE', status: 'ready', uploadDate: '2025-11-21' },
  { id: 'd36', competitor: 'indiqube', type: 'Concall Transcript', quarter: 'Q3 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-02-15' },
  { id: 'd37', competitor: 'indiqube', type: 'Quarterly Results',  quarter: 'Q3 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-02-14' },
  { id: 'd38', competitor: 'indiqube', type: 'Concall Transcript', quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-16' },
  { id: 'd39', competitor: 'indiqube', type: 'Quarterly Results',  quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-15' },
  { id: 'd40', competitor: 'indiqube', type: 'Annual Report',      quarter: 'FY26',    source: 'BSE', status: 'ready', uploadDate: '2026-05-16' },
  { id: 'd41', competitor: 'indiqube', type: 'Investor Presentation', quarter: 'Q4 FY26', source: 'Company Website', status: 'ready', uploadDate: '2026-05-15' },
  { id: 'd42', competitor: 'indiqube', type: 'Shareholding Pattern', quarter: 'Q4 FY26', source: 'BSE', status: 'ready', uploadDate: '2026-05-15' },
];

// Concall analysis data
export const concallAnalysis = {
  awfis: {
    'Q4 FY26': {
      callDate: 'May 8, 2026', duration: '72 min',
      participants: 'Amit Ramani (CMD), Sumit Lakhani (CEO), Sumit Rochlani (CFO), 14 analysts',
      tone: { overall: 'confident', opening: 'confident', guidance: 'cautious', qa: 'defensive' },
      toneChange: { qoq: 'Stable', yoy: 'Improved' },
      guidance: [
        { topic: 'Expansion', text: 'Target 280-300 centers by FY27-end', quote: 'We see a clear path to 280 centers operational and potentially 300 signed by March 2027.', page: 'p.4' },
        { topic: 'Revenue', text: 'Targeting Rs 1,700-1,800 Cr for FY27', quote: 'Our internal target for FY27 is Rs 1,700 to 1,800 crore of revenue, implying roughly 15-20% growth.', page: 'p.6' },
        { topic: 'Margins', text: 'EBITDA margin expansion to 17-18%', quote: 'As Tier-2 centers mature, we expect consolidated EBITDA margins to reach 17-18%.', page: 'p.7' },
        { topic: 'Occupancy', text: 'Targeting 82% blended by Q2 FY27', quote: 'We expect blended occupancy to cross 82% by September 2026.', page: 'p.8' },
        { topic: 'Capex', text: 'FY27 capex guided at Rs 350-400 Cr', quote: 'We plan to invest Rs 350 to 400 crore in FY27, ~60% toward new centers, 40% refurbishment.', page: 'p.11' },
        { topic: 'Strategy', text: 'Signed 3 managed campus deals, pipeline of 5', quote: 'Managed campuses are a significant growth vector \u2014 asset-light, high-margin, enterprise-sticky.', page: 'p.14' },
        { topic: 'Debt', text: 'Plan to reduce net debt by Rs 80-100 Cr in FY27', quote: 'We are prioritizing deleveraging. Target is to bring net debt down by Rs 80 to 100 crore.', page: 'p.15' },
      ],
      themes: [
        { name: 'Managed Campuses', status: 'new', frequency: 8, quote: 'Managed campuses represent our next major growth vector.' },
        { name: 'Tier-2 Expansion', status: 'recurring', frequency: 12, quote: 'Tier-2 markets continue to be the engine of our center additions.' },
        { name: 'Enterprise Focus', status: 'recurring', frequency: 6, quote: 'Enterprise revenue now contributes 68% of our top line.' },
        { name: 'Post-IPO Capital Deployment', status: 'weakened', frequency: 2, quote: 'IPO proceeds have been largely deployed as planned.' },
        { name: 'Margin Improvement', status: 'strengthened', frequency: 9, quote: 'FY26 was the year we proved we can grow profitably.' },
        { name: 'Technology Platform', status: 'new', frequency: 4, quote: 'Investing in a proprietary tech platform for space management.' },
        { name: 'Debt Reduction', status: 'new', frequency: 3, quote: 'Deleveraging is now a strategic priority.' },
      ],
      analystQA: [
        { topic: 'Revenue', analyst: 'Mukesh Saraf', firm: 'Avendus Spark', question: 'FY26 revenue growth at 11.7% vs 15% target. Why the miss?', response: 'Deliberate margin prioritization. Focused on profitable centers over pure expansion.' },
        { topic: 'Strategy', analyst: 'Adhidev Chattopadhyay', firm: 'ICICI Securities', question: 'Unit economics of managed campus vs traditional?', response: 'Managed campuses have 25-30% EBITDA margins from day one vs 6-12 month ramp. Zero capex for Awfis.' },
        { topic: 'Occupancy', analyst: 'Kunal Lakhan', firm: 'CLSA', question: 'Blended occupancy at 79.4% still below pre-COVID. When 85%+?', response: 'Mature centers (>18 months) are at 89%. New centers drag blended down. Target 82% by Q2 FY27.' },
        { topic: 'Pricing', analyst: 'Prateek Kumar', firm: 'Jefferies', question: 'How is Tier-2 pricing? ARPU dilutive?', response: 'Tier-2 ARPU 15-20% lower but center-level margins comparable due to lower rentals.' },
        { topic: 'Competition', analyst: 'Biplab Debbarma', firm: 'Antique', question: 'How does listed WeWork India change competitive strategy?', response: 'We welcome the transparency. Focus on differentiation through micro-market depth.' },
        { topic: 'Capex', analyst: 'Parikshit Kandpal', firm: 'HDFC Securities', question: 'Rs 350-400 Cr capex — funded from accruals?', response: '~70% from internal accruals, 30% from existing credit lines. No fresh equity raise.' },
        { topic: 'Margins', analyst: 'Abhinav Sinha', firm: 'Motilal Oswal', question: 'Path to 20% EBITDA margin?', response: '20% achievable by FY28 if managed campus hits 15% of portfolio.' },
        { topic: 'Debt', analyst: 'Vivek Ramakrishnan', firm: 'DSP MF', question: 'Net debt to EBITDA and timeline for debt-free?', response: 'Current ratio 0.9x. Target net-debt-free by FY29.' },
      ],
      divergences: [
        { claim: 'Revenue growth across all markets', actual: 'Tier-1 grew 8.2%, Tier-2 grew 22.4%. Growth concentrated in Tier-2.', severity: 'minor' },
        { claim: 'Margin improvement driven by operating leverage', actual: 'Occupancy improved only 1.4pp QoQ. Partly driven by one-time lease renegotiations worth Rs 12 Cr.', severity: 'notable' },
      ],
    },
  },
  wework: {
    'Q4 FY26': {
      callDate: 'May 12, 2026', duration: '58 min',
      participants: 'Karan Virwani (MD & CEO), Jayadev Sampath (CFO), 11 analysts',
      tone: { overall: 'aggressive', opening: 'aggressive', guidance: 'confident', qa: 'defensive' },
      toneChange: { qoq: 'Escalated', yoy: 'Major shift' },
      guidance: [
        { topic: 'Revenue', text: 'Targeting Rs 2,800-2,900 Cr for FY27', quote: 'We are guiding for Rs 2,800 to 2,900 crore, representing 18-22% growth.', page: 'p.5' },
        { topic: 'Expansion', text: '10-12 new centers, entering Ahmedabad & Kochi', quote: 'We plan to add 10-12 new centers in FY27, including entry into Ahmedabad and Kochi.', page: 'p.7' },
        { topic: 'IPO', text: 'Listing by Q2 FY27', quote: 'We remain on track. SEBI observations expected Q1, listing targeted Q2 FY27.', page: 'p.8' },
        { topic: 'Margins', text: 'EBITDA margin 17-18% for FY27', quote: 'With occupancy trending above 84%, we are confident in 17-18% EBITDA margins.', page: 'p.9' },
        { topic: 'Occupancy', text: '86-87% blended by FY27-end', quote: 'Recovery from 75% trough to 84.2% has been remarkable. Targeting 86-87% by March 2027.', page: 'p.6' },
      ],
      themes: [
        { name: 'IPO Readiness', status: 'strengthened', frequency: 11, quote: 'Our DRHP is with SEBI. We\'re IPO-ready across governance, compliance, and reporting.' },
        { name: 'GCC & Enterprise', status: 'recurring', frequency: 9, quote: 'GCCs remain our core differentiator \u2014 45 GCC clients contributing 52% of revenue.' },
        { name: 'Occupancy Recovery', status: 'recurring', frequency: 7, quote: 'From the 75% trough to 84.2% today \u2014 this recovery validates the brand.' },
        { name: 'Brand Independence', status: 'weakened', frequency: 2, quote: 'The India entity has always operated independently.' },
        { name: 'Premium Positioning', status: 'strengthened', frequency: 8, quote: 'Our ARPU of Rs 16,800 is 30-40% above the market average.' },
        { name: 'New City Expansion', status: 'new', frequency: 4, quote: 'For the first time, we\'re expanding beyond our 10 core cities.' },
        { name: 'Profitability Inflection', status: 'strengthened', frequency: 6, quote: 'FY26 was our inflection year. Rs 109 crore net profit.' },
      ],
      analystQA: [
        { topic: 'IPO', analyst: 'Abhinav Sinha', firm: 'Motilal Oswal', question: 'SEBI observation letter timeline?', response: 'Expect by June-July 2026. No material queries. Confident of H1 FY27 listing.' },
        { topic: 'Competition', analyst: 'Kunal Lakhan', firm: 'CLSA', question: 'WeWork global brand — fully resolved?', response: 'Signed 12 new enterprise clients post-DRHP. Brand is now a tailwind, not headwind.' },
        { topic: 'Pricing', analyst: 'Prateek Kumar', firm: 'Jefferies', question: 'ARPU 30-40% above peers. Is there a ceiling?', response: 'GCC clients pay for location, design, compliance. Price sensitivity low in this segment.' },
        { topic: 'Expansion', analyst: 'Biplab Debbarma', firm: 'Antique', question: 'Demand in Ahmedabad and Kochi?', response: 'Both have growing GCC presence. We go where enterprise clients need us.' },
        { topic: 'Strategy', analyst: 'Vivek Ramakrishnan', firm: 'DSP MF', question: 'Enam/A91 deal collapsed. Stake sale update?', response: 'Post-IPO, this becomes a secondary market matter. Focused on listing.' },
        { topic: 'Margins', analyst: 'Parikshit Kandpal', firm: 'HDFC Securities', question: 'Path from 15.5% to 20% EBITDA?', response: 'Every 1% occupancy improvement adds ~40bps to margin. Plus new centers have better unit economics.' },
      ],
      divergences: [
        { claim: 'Fastest-growing flex operator in India', actual: 'WeWork 17.3% growth. IndiQube 31.1%. Smartworks 28.3%. Both grew faster.', severity: 'notable' },
        { claim: 'Occupancy recovery validates brand resilience', actual: '84.2% is below FY23 peak of 81% on like-for-like basis. New centers inflate denominator.', severity: 'minor' },
      ],
    },
  },
  indiqube: {
    'Q4 FY26': {
      callDate: 'May 15, 2026', duration: '48 min',
      participants: 'Rishi Das (Chairman & CEO), Meghna Agarwal (Co-founder & Executive Director), 8 analysts',
      tone: { overall: 'confident', opening: 'confident', guidance: 'aggressive', qa: 'confident' },
      toneChange: { qoq: 'Improved', yoy: 'Improved' },
      guidance: [
        { topic: 'Revenue', text: 'Targeting Rs 800-850 Cr for FY27', quote: 'We are targeting Rs 800 to 850 crore, maintaining 30%+ growth.', page: 'p.4' },
        { topic: 'Expansion', text: '140-150 centers by FY27-end', quote: 'We aim to cross 140 and potentially reach 150 centers.', page: 'p.5' },
        { topic: 'Margins', text: 'EBITDA margin 18-20% for FY27', quote: 'Operating at 18% in Q4, believe 18-20% sustainable with scale.', page: 'p.6' },
        { topic: 'Expansion', text: '3 new cities: Jaipur, Lucknow, Chandigarh', quote: 'Enterprise demand in these Tier-2 markets is underserved.', page: 'p.7' },
      ],
      themes: [
        { name: 'Fastest Growth', status: 'new', frequency: 6, quote: 'We\'re now the fastest-growing listed flex workspace operator.' },
        { name: 'Bengaluru Dominance', status: 'recurring', frequency: 5, quote: '40% of revenue from Bengaluru, 48 centers, near-90% occupancy.' },
        { name: 'Mid-Market Sweet Spot', status: 'recurring', frequency: 4, quote: 'We serve companies that need quality space but aren\'t paying WeWork premiums.' },
        { name: 'Tier-2 Entry', status: 'new', frequency: 3, quote: 'FY27 is our Tier-2 entry year. Jaipur, Lucknow, Chandigarh.' },
        { name: 'Post-Listing Capital', status: 'weakened', frequency: 2, quote: 'Listing capital has been deployed into growth.' },
        { name: 'Occupancy Leadership', status: 'strengthened', frequency: 7, quote: '86.2% blended \u2014 the highest in the sector.' },
      ],
      analystQA: [
        { topic: 'Revenue', analyst: 'Mukesh Saraf', firm: 'Avendus Spark', question: 'Can you sustain 30% growth at scale?', response: 'Indian flex market growing 20-25%. With Tier-2 entry, 30% sustainable for FY27-28.' },
        { topic: 'Competition', analyst: 'Adhidev Chattopadhyay', firm: 'ICICI Securities', question: 'How do you compete with WeWork in enterprise?', response: 'Different segment. We serve Rs 11-12K ARPU, not Rs 16K. Quality without WeWork premium.' },
        { topic: 'Strategy', analyst: 'Kunal Lakhan', firm: 'CLSA', question: '40% revenue from Bengaluru — concentration risk?', response: 'It\'s a strength. Largest flex market, still growing. Diversifying via other cities.' },
        { topic: 'Expansion', analyst: 'Prateek Kumar', firm: 'Jefferies', question: 'What gives confidence in Tier-2 demand?', response: '15+ enterprises expressed interest. GCCs expanding beyond Bengaluru and Hyderabad.' },
      ],
      divergences: [
        { claim: 'Highest occupancy in the sector', actual: 'IndiQube 86.2% vs Smartworks 85.6%. Gap is only 0.6pp and could flip.', severity: 'minor' },
      ],
    },
  },
};

export const guidanceScorecard = [
  { competitor: 'awfis', topic: 'Revenue', guidance: 'Rs 1,500-1,600 Cr', actual: 'Rs 1,475 Cr', status: 'missed' },
  { competitor: 'awfis', topic: 'EBITDA Margin', guidance: '15-16%', actual: '15.5%', status: 'met' },
  { competitor: 'awfis', topic: 'Center Count', guidance: '240-250 centers', actual: '243', status: 'met' },
  { competitor: 'awfis', topic: 'Occupancy', guidance: '80%+ blended', actual: '78.5%', status: 'missed' },
  { competitor: 'awfis', topic: 'Tier-2 Cities', guidance: '3 new cities', actual: '2 (Guwahati delayed)', status: 'missed' },
  { competitor: 'wework', topic: 'Revenue', guidance: 'Rs 2,300-2,400 Cr', actual: 'Rs 2,370 Cr', status: 'met' },
  { competitor: 'wework', topic: 'Occupancy', guidance: '83-85%', actual: '82.7%', status: 'missed' },
  { competitor: 'wework', topic: 'Net Profit', guidance: 'Profitable full year', actual: 'Rs 109 Cr profit', status: 'beat' },
  { competitor: 'wework', topic: 'IPO', guidance: 'List by Q4 FY26', actual: 'Delayed to FY27', status: 'missed' },
  { competitor: 'wework', topic: 'Centers', guidance: '75-80', actual: '78', status: 'met' },
  { competitor: 'indiqube', topic: 'Revenue', guidance: 'Rs 580-620 Cr', actual: 'Rs 616 Cr', status: 'met' },
  { competitor: 'indiqube', topic: 'Growth', guidance: '25%+ YoY', actual: '31.1% YoY', status: 'beat' },
  { competitor: 'indiqube', topic: 'Occupancy', guidance: '84-85%', actual: '85.2%', status: 'beat' },
  { competitor: 'indiqube', topic: 'Profitability', guidance: 'Breakeven or small profit', actual: 'Rs 42 Cr profit', status: 'beat' },
  { competitor: 'indiqube', topic: 'Centers', guidance: '112-118', actual: '118', status: 'met' },
];

export const briefs = [
  { id: 'b1', quarter: 'Q3 FY26', type: 'quarterly', generatedDate: '2026-01-28', competitors: ['awfis','wework','indiqube'], sections: 9 },
  { id: 'b2', quarter: 'Q2 FY26', type: 'quarterly', generatedDate: '2025-10-22', competitors: ['awfis','wework','indiqube'], sections: 9 },
  { id: 'b3', quarter: 'Q4 FY25', type: 'annual',    generatedDate: '2025-05-12', competitors: ['awfis','wework'], sections: 13 },
];

export const talkingPoints = [
  { category: 'Strengths to Highlight', points: [
    { text: 'Smartworks delivered 28.3% revenue growth in FY26 \u2014 second only to IndiQube, ahead of Awfis (11.7%) and WeWork (17.3%).', data: 'FY26 revenue Rs 1,125 Cr vs FY25 Rs 877 Cr', competitor: 'All' },
    { text: 'EBITDA margin expanded 330bps to 16.5% \u2014 the sharpest margin improvement in the sector.', data: 'FY25 13.2% \u2192 FY26 16.5%. Awfis +190bps. WeWork +190bps.', competitor: 'All' },
    { text: 'Occupancy of 85.6% \u2014 second-highest in the industry, above 83% for 6 consecutive quarters.', data: 'IndiQube 86.2%. WeWork 84.2%. Awfis 79.4%.', competitor: 'All' },
    { text: 'First full year of profitability with Rs 68 Cr net profit \u2014 a decisive turning point.', data: 'FY25 loss Rs 2 Cr \u2192 FY26 profit Rs 68 Cr', competitor: null },
  ]},
  { category: 'FY Achievement Highlights', points: [
    { text: 'FY26 inflection year: 28% revenue growth, 16.5% margin, first profitable year, 11 new centers, 3 new cities.', data: null, competitor: null },
    { text: 'Net debt reduced from Rs 235 Cr to Rs 143 Cr \u2014 growing while deleveraging.', data: 'Debt Rs 285 Cr - Cash Rs 142 Cr = Net debt Rs 143 Cr', competitor: null },
  ]},
  { category: 'Questions to Prepare For', points: [
    { text: 'Revenue scale vs WeWork (Rs 2,370 Cr) or Awfis (Rs 1,475 Cr):', data: 'We\'re growing faster \u2014 28.3% vs 17.3% and 11.7%. Gap narrows significantly by FY28.', competitor: 'WeWork, Awfis' },
    { text: 'IndiQube\'s higher occupancy (86.2% vs 85.6%):', data: 'Gap is 60bps. We operate in 19 cities vs 11. Mature centers run at 91%.', competitor: 'IndiQube' },
    { text: 'Capex intensity:', data: 'Rs 247 Cr for 11 centers = Rs 22.5 Cr/center, 10-15% more efficient than FY25.', competitor: null },
  ]},
  { category: 'Next-FY Positioning', points: [
    { text: 'All competitors guiding for Tier-2 expansion in FY27. Smartworks has been in Tier-2 since FY24 \u2014 12-18 month head start.', data: null, competitor: 'All' },
    { text: 'Sector narrative shifting from "can flex make money?" to "who can grow profitably at scale?" \u2014 our FY26 answers that.', data: null, competitor: null },
  ]},
  { category: 'Risks to Address', points: [
    { text: 'WeWork India IPO (Q2 FY27) brings a well-capitalized competitor with Rs 2,370 Cr revenue.', data: 'Articulate: higher growth rate, multi-city presence, improving margins.', competitor: 'WeWork' },
    { text: 'Awfis managed campus push could accelerate their expansion without proportional capex.', data: 'Monitor signing pace. 3 deals in Q4, pipeline of 5.', competitor: 'Awfis' },
  ]},
];

export const riskFlags = [
  { severity: 'notable', competitor: 'wework', title: 'IPO likely Q2 FY27', description: 'DRHP filed Jan 2025, SEBI observations expected Jun-Jul 2026. Largest competitor gets growth capital.', implication: 'Expect accelerated expansion post-listing. Prepare competitive positioning.' },
  { severity: 'notable', competitor: 'awfis', title: 'Missed FY26 revenue and occupancy guidance', description: 'Revenue Rs 1,475 Cr vs Rs 1,500-1,600 Cr guided. Occupancy 78.5% vs 80%+.', implication: 'Analysts may scrutinize FY27 guidance skeptically. If Awfis stumbles, opportunity for Smartworks.' },
  { severity: 'notable', competitor: 'indiqube', title: 'Entering Smartworks\' Tier-2 markets', description: 'Jaipur, Lucknow, Chandigarh planned for FY27. Direct overlap with Smartworks targets.', implication: 'First-mover advantage matters in these markets. Monitor closely.' },
  { severity: 'watch', competitor: 'awfis', title: 'Managed campus model gaining traction', description: '3 deals signed Q4 FY26, pipeline of 5 more. Asset-light, high-margin.', implication: 'Could let Awfis grow faster with less capex. Changes competitive math.' },
  { severity: 'watch', competitor: 'wework', title: 'Expanding beyond 10 core cities', description: 'Ahmedabad and Kochi planned for FY27. First multi-city expansion.', implication: 'WeWork becomes a broader competitive threat if new cities succeed.' },
  { severity: 'watch', competitor: 'indiqube', title: 'Retention rate 91% \u2014 highest in sector', description: 'Smartworks estimated at ~87%. IndiQube has strongest client stickiness.', implication: 'Understand what drives it: pricing, service, or product.' },
];

// Helper
export function getCompetitor(id) {
  if (id === 'smartworks') return smartworks;
  return competitors.find(c => c.id === id);
}

export function formatCurrency(val) {
  if (val >= 1000) return `\u20B9${(val/1).toLocaleString('en-IN')} Cr`;
  return `\u20B9${val} Cr`;
}

export function formatNumber(val) {
  return val?.toLocaleString('en-IN') ?? '\u2014';
}
