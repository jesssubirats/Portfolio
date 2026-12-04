/* Portfolio content library. Edit facts here; every page view reads from this one file.
   Rules: verified facts only. Gross reimbursement potential is an estimate at Medicare rates, not collected revenue.
   Strategic partnership development is not contract negotiation. Commercial due diligence is not M&A diligence.
   GeneID Insights is an EMR criteria-based service, not an AI product. */
window.PORTFOLIO = {
  updated: '2026-12-03',
  profile: {
    name: 'Jessica Subirats',
    headline: 'Healthcare Strategy & Commercial Development Leader',
    valueProp: 'I lead multistate diagnostics sales teams, and I took GeneID Insights, EMR criteria-based software, from concept to launch.',
    location: 'Houston, TX',
    seeking: 'Director, Senior Director and VP roles in commercial strategy, strategic partnerships, go-to-market, commercial operations and healthcare innovation. Remote, or hybrid in Houston.',
    email: 'jess.subirats@gmail.com',
    linkedin: 'https://www.linkedin.com/in/jessica-subirats-44632a78/',
    requestForm: 'https://tally.so/r/lbkZDo',
    photo: 'headshot.webp'
  },

  metrics: [
    { value: '$20M+', label: 'estimated gross reimbursement potential at Medicare rates', note: 'Up from approximately $17M in 2024, before my promotion to VP in February 2025. An estimate, not collected revenue.' },
    { value: '100+', label: 'physician ordering accounts opened', note: 'Across my GeneID tenure, 2019 to 2026' },
    { value: '7 in 8 wks', label: 'account managers hired', note: 'HubSpot workflows and automation helped us go from one new rep a month at best to seven hires in eight weeks' },
    { value: '10 → 17', label: 'direct reports', note: 'A separate count from the field team of account managers, which grew from 5 to 12' },
    { value: '3 wks → 7 days', label: 'provider go-live', note: 'Onboarding redesign as Regional Sales Director' },
    { value: '36,000+', label: 'provider organizations mapped in HubSpot', note: 'Plus 47,000+ clinicians, segmented into territories' }
  ],

  /* The four role sections. Each leads with its strongest example and links the matching résumé. */
  areas: [
    { id: 'gtm', nav: 'Strategy & GTM', title: 'Commercial Strategy & Go-to-Market', resume: 'strategy', lead: 'insights',
      intro: 'Where to grow and how to take a service to market: EMR criteria-based software from concept to launch, bottom-up market assessments, pricing, and build, buy or partner decisions.',
      competencies: ['Commercial Strategy', 'Go-to-Market Strategy', 'Product Commercialization', 'Market Opportunity Assessment', 'Financial Modeling', 'Pricing Strategy', 'Build vs. Buy vs. Partner'],
      cases: ['market-expansion', 'due-diligence', 'pricing-models'] },
    { id: 'ops', nav: 'Commercial Operations', title: 'Commercial Operations', resume: 'ops', lead: 'intelligence-dashboard',
      intro: 'The systems a commercial team runs on: web apps that track performance, HubSpot workflows and automation, forecasting, KPIs and onboarding.',
      competencies: ['Commercial Operations', 'CRM and Workflow Automation', 'Commercial Analytics', 'Forecasting', 'Performance Management', 'Process Design'],
      /* From the Q1 2026 review deck, slides 10 and 13. */
      example: { id: 'pipeline-visibility', eyebrow: 'Example · HubSpot pipeline review', title: 'When the CRM made the pipeline look healthier than it was',
        body: 'In our Q1 2026 review, HubSpot showed contacts moving from Lead to Active efficiently. When I looked closer, reps weren’t adding leads until late in the fast-start stage, so early drop-off never showed up and lifecycle conversion looked better than the pipeline really was. I set 45-day expectations for each rep that track activity and weekly stage movement, not just closed accounts.',
        standard: [['20–25', 'provider visits, 120–150 touches'], ['25–35', 'conversations'], ['10–15', 'demos'], ['15–25', 'active accounts moving stages weekly'], ['1–2', 'new accounts closed']] },
      cases: ['operations-scale', 'insights'] },
    { id: 'partnerships', nav: 'Partnerships', title: 'Strategic Partnerships & Provider Growth', resume: 'partnerships', lead: 'reference-lab',
      intro: 'Relationships that open new referral channels, from a reference laboratory partnership with a large provider network to provider implementation, adoption and education.',
      competencies: ['Strategic Partnership Development', 'Business Development', 'Provider Implementation', 'Stakeholder Management', 'Vendor Evaluation', 'Healthcare Marketing'],
      /* Confirmed by Jessica: her role and the rollout. No results figures. */
      example: { id: 'nobilis-preferred-vendor', eyebrow: 'Example · ClickMD Patients, 2016–2017', title: 'Preferred vendor designation with Nobilis Health',
        body: 'I won ClickMD Patients a preferred vendor designation with Nobilis Health. I pitched ClickMD to Nobilis, built the relationship over time, showed results from campaigns we ran for Nobilis-affiliated practices, and took us through their vendor approval. After the designation, ClickMD ran marketing for Nobilis facilities, with campaign budgets shared between the practices and Nobilis Health.' },
      cases: ['due-diligence', 'marketing-demand'] },
    { id: 'sales', nav: 'Sales Leadership', title: 'Sales Leadership', resume: 'sales', lead: 'operations-scale',
      intro: 'Building and leading multi-state diagnostics teams: hiring at pace, coaching, promotions and performance management, reporting to the CEO and COO.',
      competencies: ['Sales Leadership', 'Recruiting and Hiring', 'Field Coaching', 'Performance Management', 'Territory Planning', 'Executive Reporting'],
      cases: ['intelligence-dashboard', 'reference-lab'] }
  ],

  cases: [
    { id: 'insights', area: 'gtm', title: 'GeneID Insights', kicker: 'Product innovation and commercialization',
      summary: 'I conceived GeneID Insights, EMR criteria-based software that found patients in a practice’s own records who met genetic testing criteria, with specimens collected on site. I owned the commercial and operational work from concept through launch and rollout.',
      brief: { problem: 'Practices had no proactive way to find patients in their own records who met genetic testing criteria.', owned: 'The concept, requirements, workflow design, testing, release approval, pricing and rollout. The technology partner did the software engineering.', result: 'Launched and rolled out across partner practices. The pilot, July 2025 through April 2026 (51,236 outreach calls, 241 approved tests), gave me the data to build a better plan for managing calls, automation and patient support training, which we put in place.' },
      outcomes: ['Taken from concept through launch and rollout with a technology partner', 'Pilot, July 2025 through April 2026: 51,236 outreach calls', '1,218 patients answered and completed the medical-necessity screening questionnaire, about 2.4% of calls', '241 approved tests in the same period', 'Pilot results shaped the changes we put in place: a pre-screen, an auto dialer, an in-office calling role, patient reminders and more training'],
      challenge: 'Practices had no proactive way to find patients in their own records who met genetic testing criteria. Identification depended on what came up during a visit.',
      responsibility: 'Owner of the commercial and operational work: the product idea, business requirements, development priorities, clinical workflows, testing, release approval and rollout. On the commercial side: positioning, pricing, collateral and the first field rollout. Software engineering was done by the technology partner, not by me.',
      approach: ['Researched competing diagnostic labs to find where a proactive, criteria-based service would stand apart.', 'Weighed building in-house, buying an existing tool and partnering, and chose a technology partnership.', 'Paired EMR criteria-based identification with an embedded, on-site specimen collection model so identified patients could be tested in the practice.'],
      execution: ['Wrote the business requirements and set development priorities with the partner.', 'Designed the clinical and outreach workflows and ran testing before approving release.', 'Positioned and priced the software at $199/month with a 90-day trial, built the collateral set and led provider adoption.'],
      outcome: 'The software launched and rolled out across partner practices. The pilot ran from July 2025 through April 2026 and logged 51,236 outreach calls. 1,218 patients, about 2.4% of calls, answered and completed the medical-necessity screening questionnaire, and 241 tests were approved. Seeing how few calls reached a completed screening, I used the pilot results to build a better plan going forward: how outreach calls are managed, automations to support the workflow, and additional training for the patient support team, and we put it in place. How I worked out where outreach was breaking down is in the next section.',
      /* After-launch evaluation, from the Q1 2026 review deck (slides 15–17, 21–22). Practice values on the comparison
         are approximate, read from the internal chart. The modeled scenario is not a measured result. */
      /* After-launch evaluation, from the Q1 2026 review deck (slides 15–17, 21–22).
         Public figures: cleared pilot totals only (51,236 calls, 1,218 completed screenings, 241 approved tests) and values computed from them.
         Practice-level values are not published; the practice comparison uses illustrative bar lengths. The modeled scenario is not a measured result. */
      deepDive: {
        id: 'outreach-bottleneck',
        title: 'How I found the bottleneck in patient outreach',
        kicker: 'After launch · Pilot, July 2025 through April 2026',
        intro: 'Once Insights was live, I went back through the pilot data to decide where the team’s time would do the most good. I looked at the whole outreach funnel first, then compared practices against each other.',
        funnelFinding: { heading: 'Most patients were lost before screening, not after', body: 'From July 2025 through April 2026, the team made 51,236 outreach calls. 1,218 patients answered and completed the medical-necessity screening questionnaire, about 2.4% of calls. After that point the funnel held up: 241 tests were approved, about 1 in 5 screened patients. So the problem wasn’t how many calls we made. The biggest drop-off came before patients completed screening. That’s where I focused the next round of changes.' },
        funnel: {
          title: 'Pilot outreach funnel', period: 'Jul 2025 – Apr 2026, all pilot practices',
          steps: [
            { label: 'Outreach calls', n: '51,236' },
            { label: 'Completed screening', n: '1,218', rate: 2.4, rateLabel: '2.4% of calls', hot: true },
            { label: 'Tests approved', n: '241', rate: 20, rateLabel: '≈20% of screened' }
          ],
          modeledValue: '≈608', modeledLabel: 'approved tests from the same calls, vs 241',
          modeled: 'Assumptions: 6% of calls reach a completed screening instead of 2.4%, and about 20% of screened patients still end with an approved test, as in the pilot. That gives about 3,074 screenings from the same 51,236 calls. The 6% is a target I set for the model, not a result.',
          caption: 'July 2025 through April 2026: only 2.4% of calls reached a completed screening, while about 1 in 5 screened patients ended with an approved test. That’s why I focused on the screening step first.'
        },
        compareFinding: { heading: 'Some practices needed far more calls than others for one approved test', body: 'Next I compared calls per approved test by practice. Across the pilot it took about 212 calls to get one approved test, and the gap between the most and least efficient practices was wide. The practices that got more patients through screening also did best further down the funnel. So I sorted practices by two things: how often a call led to a completed screening, and how often a test was approved.' },
        compare: {
          title: 'Calls per approved test, by practice group', badge: 'Illustrative', note: 'Bar lengths show the pattern I found, not actual practice values. Shorter is better. The % is each group’s share of active pilot accounts, rounded.',
          groups: [
            { key: 'expand', action: 'Expand outreach', why: 'Strong screening and strong approvals.', count: '22%', bar: 12 },
            { key: 'target', action: 'Improve targeting, then add volume', why: 'Good approvals, but too few calls reached screening.', count: '22%', bar: 26 },
            { key: 'screen', action: 'Tighten the pre-screen', why: 'Screened well, but test type or insurance often didn’t line up.', count: '22%', bar: 48 },
            { key: 'fix', action: 'Fix provider engagement first', why: 'Low on both, so onboarding and provider buy-in came before more calls.', count: '33%', bar: 85 }
          ],
          caption: 'July 2025 through April 2026: grouping practices by screening rate and approval rate showed me where more outreach would pay off and where screening or provider engagement had to be fixed first.'
        },
        recommendations: [
          'Add a pre-screen before scheduling. Confirm the test type, insurance and documentation before a patient is booked.',
          'Make outreach part of the practice. Open each call on behalf of the patient’s own provider, and give the team more coaching on objections.',
          'Tighten onboarding. Get providers engaged, set clear scheduling rules up front, and train front-desk staff to handle patient calls about testing.'
        ],
        roles: [
          ['What I analyzed', 'The pilot funnel from call to approved test, July 2025 through April 2026, and calls per approved test for each practice.'],
          ['What I recommended', 'The three changes above, plus a plan for managing calls, workflow automations and more training for the patient support team.'],
          ['What the team implemented', 'All of it. We added the pre-screen, more outreach training and coaching, tighter onboarding and an auto dialer. We created a hybrid role that put a genetic testing specialist in the practice to make calls from a number patients recognized. We also tightened up no-shows and cancellations with more patient follow-up and reminders through Calendly and our proprietary software.']
        ]
      },
      competencies: ['Product Strategy', 'Build vs. Buy vs. Partner', 'Business Requirements', 'Go-to-Market Strategy', 'Pricing', 'Competitive Intelligence'],
      assets: ['insights-hub', 'provider-hub'], related: ['due-diligence', 'intelligence-dashboard', 'pricing-models'] },

    { id: 'intelligence-dashboard', area: 'ops', title: 'Commercial Performance Web App', kicker: 'A web app for tracking commercial performance',
      summary: 'I set the requirements for and built a web app that tracked commercial performance. It brought test submissions, insurance verifications and laboratory approvals into one view, replaced a manual spreadsheet roll-up and became the basis for forecasting and executive reviews.',
      brief: { problem: 'Performance lived in separate systems and a manual spreadsheet roll-up, so leadership could not see where approvals were being lost.', owned: 'The requirements and the build: one view of submissions, insurance verifications and lab approvals by territory, account manager, account and specialist.', result: 'One source for the forecast and performance reviews. It exposed a falling approval rate as a system-wide process issue, which I addressed with a two-business-day record upload standard.' },
      outcomes: ['Replaced a manual spreadsheet roll-up', 'Performance by territory, account manager, account and specialist', 'Exposed a falling approval rate as a system-wide issue, not a rep problem'],
      challenge: 'Leadership saw volume but not what was holding approvals back. Reporting was a manual spreadsheet roll-up, so problems surfaced late and could not be traced to a territory, account or step.',
      responsibility: 'Defined the business questions and requirements, built the web app and the analytical model with AI assistance, and used them in executive reviews. This was practical AI adoption, not independent software engineering.',
      approach: ['Started from the decisions leadership needed to make: where volume was growing, where approvals were lost, and which accounts and specialists needed attention.', 'Joined three sources into one model: test submissions, insurance verifications and laboratory approvals.', 'Added views by territory, account manager, account and individual specialist, an outreach calendar and a mode that isolates GeneID Insights.'],
      execution: ['Used the web app in pipeline reviews and for the forecast.', 'In Q1 2026 test volume rose 2.7 times year over year, while the approval rate fell from about 52% to 34% against a 60% target.', 'Traced the drop to test mix and late medical-record uploads across the system, and set a two-business-day upload standard.'],
      outcome: 'Leadership gained one source for the forecast and performance reviews, and the approval problem was handled as a process issue with a clear standard instead of being blamed on individual reps.',
      competencies: ['Commercial Analytics', 'Commercial Forecasting', 'Executive Decision Support', 'AI-Enabled Workflow Development'],
      assets: ['dash-managers', 'dash-specialists'], related: ['operations-scale', 'insights'] },

    { id: 'reference-lab', area: 'partnerships', title: 'Reference Laboratory Partnership', kicker: 'Strategic partnership development',
      summary: 'I identified an alternative route to growth: serving a large provider network under one organizational umbrella as its reference laboratory. I developed the partnership model end to end, and it produced genetic testing referrals and revenue-generating relationships.',
      brief: { problem: 'Growth depended on opening practices one at a time.', owned: 'Found the opportunity and developed the reference laboratory partnership end to end with a large provider network under one organizational umbrella, through implementation.', result: 'A new referral channel for genetic testing beyond individual ordering accounts, with revenue-generating relationships across the network.' },
      outcomes: ['A new commercial channel beyond individual ordering accounts', 'Genetic testing referrals from across the network', 'Revenue-generating commercial relationships'],
      challenge: 'Growth had depended on opening practices one at a time. A large network under a single umbrella could send referrals at scale, but only with a model that worked for both organizations.',
      responsibility: 'Found the opportunity and developed the partnership model, from the first conversations through implementation. Formal contract negotiation and execution were not part of my role; my work was developing the relationship and the operating model.',
      approach: ['Looked beyond one-practice-at-a-time growth for a channel that could deliver referrals at scale.', 'Identified a large healthcare provider network operating under one organizational umbrella as the opportunity.', 'Shaped a reference laboratory model around what that network needed.'],
      execution: ['Developed the partnership model and the relationship end to end.', 'Engaged stakeholders across the network to turn the model into genetic testing referrals.'],
      outcome: 'The partnership generated genetic testing referrals and revenue-generating commercial relationships. The partner is not named here to respect confidentiality, and financial results are not published.',
      competencies: ['Strategic Partnership Development', 'Business Development', 'Stakeholder Management', 'Implementation'],
      assets: ['provider-hub'], related: ['due-diligence', 'market-expansion'] },

    { id: 'market-expansion', area: 'gtm', title: 'Market Expansion: Rural Tennessee and Kentucky', kicker: 'Market opportunity assessment',
      summary: 'I built a bottom-up assessment of rural Tennessee and Kentucky to decide where expansion would pay off, using referring providers, population, insurance coverage and reimbursement potential.',
      outcomes: ['A bottom-up view of the opportunity, area by area', 'Geographic priorities for where to go first'],
      challenge: 'Expanding into rural markets spreads field resources thin. The question was which areas had enough referring providers, covered patients and reimbursement potential to justify the investment.',
      responsibility: 'Designed the assessment, gathered and modeled the data, and turned it into geographic priorities.',
      approach: ['Started from privately owned referring provider practices, the most likely early adopters of an embedded testing model.', 'Layered in population and demographics, insurance coverage and estimated reimbursement potential.', 'Compared areas on the same basis to rank them.'],
      execution: ['Combined the inputs into one comparison of areas.', 'Turned the comparison into geographic priorities with the reasoning behind each.'],
      outcome: 'Leadership had a ranked, explainable view of where to expand first. Market-size totals are not shown here.',
      competencies: ['Market Opportunity Assessment', 'Financial and Excel Modeling', 'Market Expansion', 'Strategic Planning'],
      assets: [], related: ['pricing-models', 'reference-lab'] },

    { id: 'due-diligence', area: 'gtm', title: 'Commercial Due Diligence and Strategic Sourcing', kicker: 'Build, buy or partner',
      summary: 'I evaluated whether to build capabilities in-house or partner for them, compared outside providers on capability and price, and recommended partners, including interprofessional consulting providers and a technology partner.',
      outcomes: ['In-house and outsourced options compared on the same criteria', 'Outside providers evaluated on capability and price', 'A technology partner chosen for GeneID Insights'],
      challenge: 'New services needed capabilities GeneID did not have in-house: interprofessional consulting and technology for patient identification. Building them would be slow; partnering carried cost and dependency risk.',
      responsibility: 'Ran the commercial evaluation: internal feasibility, research into alternative providers, capability and pricing comparisons, and a recommendation. This was commercial and operational due diligence, not acquisition or M&A diligence.',
      approach: ['Assessed whether GeneID could deliver interprofessional consulting internally and what it would take.', 'Researched alternative providers and compared capabilities and pricing.', 'Evaluated the technology partner’s platform against what GeneID Insights required.'],
      execution: ['Brought the comparison and a recommendation to leadership.', 'Supported the final partner selection.'],
      outcome: 'Partners were selected on documented capability, cost and fit, and a technology partner was selected for GeneID Insights.',
      competencies: ['Commercial Due Diligence', 'Vendor Evaluation', 'Build vs. Buy vs. Partner', 'Business Case Development'],
      assets: [], related: ['insights', 'reference-lab'] },

    { id: 'pricing-models', area: 'gtm', title: 'Pricing Strategy and Commercial Models', kicker: 'Cash-pay pricing and commercial models',
      summary: 'I set self-pay pricing for Alzheimer’s genetic testing that insurance did not cover, priced GeneID Insights, and developed physician practice lease arrangements on a fair-market-value basis, through to the agreements and implementation.',
      outcomes: ['A cash-pay price for a test insurance would not cover', 'GeneID Insights priced at $199/month with a 90-day trial', 'Physician practice lease arrangements coordinated and implemented'],
      challenge: 'Some services had no insurance path, so patients needed a self-pay option, and new services and practice arrangements each needed a commercial model before they could launch.',
      responsibility: 'Developed the pricing and commercial models, worked out lease amounts within a fair-market-value framework, coordinated the agreements and oversaw implementation. This did not include certified fair-market-value valuation or legal review.',
      approach: ['Established a self-pay price for Alzheimer’s genetic testing that insurance did not cover.', 'Priced GeneID Insights at $199/month with a 90-day trial.', 'Determined lease amounts for physician practice lease arrangements on a fair-market-value basis.'],
      execution: ['Coordinated agreements with practices and the internal teams involved.', 'Oversaw implementation of the leases and pricing in the field.'],
      outcome: 'GeneID had a cash-pay option for patients without coverage, a launch price for Insights, and practice lease arrangements in place.',
      competencies: ['Pricing Strategy', 'Cash-Pay Healthcare', 'Commercial Models', 'Financial Modeling'],
      assets: [], related: ['insights', 'market-expansion'] },

    { id: 'operations-scale', area: 'sales', title: 'HubSpot Hiring and Onboarding Redesign', kicker: 'Recruiting, onboarding and team scale-up',
      summary: 'Before the redesign we could bring on one new rep a month at best. I rebuilt recruiting and onboarding in HubSpot, and the workflows and automation helped us hire seven account managers in eight weeks.',
      brief: { problem: 'The company needed a larger field team, but hiring moved one representative at a time: one new hire a month at best.', owned: 'The recruiting and onboarding redesign in HubSpot, the workflow automation, candidate pages, KPIs and the onboarding program.', result: 'Seven account managers hired in eight weeks. The field team grew from five to 12 account managers, and my direct reports grew from 10 to 17.' },
      outcomes: ['HubSpot workflows and automation helped us go from one new rep a month at best to seven hires in eight weeks', 'Field team of account managers: 5 → 12', 'Direct reports: 10 → 17, a separate count that also includes business development, hiring and training, and patient support'],
      challenge: 'The company needed a larger field team without losing control of pipeline, onboarding quality or performance. Hiring moved one representative at a time, at best one new hire a month.',
      responsibility: 'Owned hiring and onboarding end to end, along with CRM architecture, KPIs and performance reviews. Led 10 direct reports before the hires and 17 after, and worked across software, billing, clinical operations, marketing and patient support.',
      approach: ['Rebuilt recruiting and onboarding in HubSpot, using workflow automation to move candidates and new hires through each stage.', 'Set KPIs, standard procedures and performance expectations during a hiring freeze, so the system was ready before hiring restarted.', 'Built candidate web apps that explained the real job so applicants self-selected, and role-based training with certification checkpoints.'],
      execution: ['Hired seven account managers from 141 candidates between June and August.', 'Introduced pipeline reviews and a 45-day pipeline standard per rep.', 'Coached the expanded team through field visits, performance reviews and corrective action.'],
      outcome: 'HubSpot workflows and automation helped us go from one new rep a month at best to seven hires in eight weeks. The field team grew from five to 12 account managers, and my direct reports grew from 10 to 17.',
      competencies: ['Recruiting and Hiring', 'CRM and Workflow Automation', 'Performance Management', 'Organizational Design', 'Cross-Functional Leadership'],
      assets: ['sam-candidates', 'gts-candidates', 'dash-managers'], related: ['intelligence-dashboard', 'reference-lab'] },

    { id: 'marketing-demand', area: 'partnerships', title: 'Healthcare Marketing and Demand Generation', kicker: 'Patients, providers and partners',
      summary: 'Before GeneID I ran an independent healthcare consulting business, ClickMD Patients, managing marketing programs above $500,000 a year for practices, imaging centers, surgical facilities and hospitals, including cash-pay elective care.',
      outcomes: ['Healthcare marketing programs above $500,000 a year, tracked on ROI and cost per acquired patient', 'Cash-pay and elective care, including plastic surgery practices', 'Bilingual provider and patient materials at GeneID'],
      challenge: 'Practices and facilities needed patients and referrals they could trace to their spend, often for elective, cash-pay services.',
      responsibility: 'Founded and ran ClickMD Patients: strategy, campaign planning, budgets and results tracking. Later, at GeneID, positioning and provider and patient education for new services.',
      approach: ['Planned campaigns across radio, digital, outdoor, websites, SEO and events.', 'Measured return on investment and cost per acquired patient, and moved budget to what worked.', 'Worked with a spine implant company in 2016 on surgeon awareness of a new technology.'],
      execution: ['Organized and emceed a seminar during NASS 2016 where orthopedic and spine startups presented to surgeons as prospective investors, with TMCx leadership taking part.', 'At GeneID, built provider and patient pages in English and Spanish that shortened implementation.'],
      outcome: 'Clients could see what their marketing produced in patients and referrals, and GeneID’s provider and patient materials did more of the explaining before a rep arrived.',
      competencies: ['Healthcare Marketing', 'Demand Generation', 'Cash-Pay Healthcare', 'Product Positioning', 'Provider Education'],
      assets: ['provider-hub', 'patient-referral', 'xenome-patients', 'comarketing', 'aba'], related: ['operations-scale', 'insights'] }
  ],

  assets: [
    { id: 'dash-managers', title: 'Account manager performance tracker', category: 'Commercial performance', img: 'dashboard-account-managers.png', shows: 'Web app that tracks submissions, approval rate and monthly trend for each account manager, flagging month-over-month drops for coaching.', note: 'Internal sample. Names replaced with role codes.' },
    { id: 'dash-specialists', title: 'Account and specialist performance tracker', category: 'Commercial performance', img: 'dashboard-account-specialist.png', shows: 'Web app that breaks performance down by account and individual testing specialist, used to target coaching and account support.', note: 'Internal sample. Accounts anonymized.' },
    { id: 'insights-hub', title: 'GeneID Insights provider app', category: 'Product launch', img: 'insights-hub.jpg', url: 'https://jesssubirats.github.io/geneidinsights/', shows: 'Web app that explains to providers how Insights finds patients who meet testing criteria, and walks a practice through getting started.' },
    { id: 'provider-hub', title: 'Provider onboarding app', category: 'Provider onboarding', img: 'provider-hub.jpg', url: 'https://jesssubirats.github.io/hcp/', shows: 'Web app that supports practice setup: what each panel covers, how in-office collection works and how a practice starts ordering.' },
    { id: 'patient-referral', title: 'Patient referral app (English and Spanish)', category: 'Patient engagement', img: 'patient-referral.jpg', url: 'https://jesssubirats.github.io/patient-referrals/', shows: 'Bilingual web app that supports the patient referral workflow: the panels, the collection process, privacy protections and common questions.' },
    { id: 'xenome-patients', title: 'Exome sequencing family education app', category: 'Patient engagement', img: 'xenome-patients.jpg', url: 'https://jesssubirats.github.io/xenome-patients/', shows: 'Web app that explains the clinical case for exome sequencing to families after years of inconclusive testing.' },
    { id: 'comarketing', title: 'Co-marketing page builder template', category: 'Provider onboarding', img: 'comarketing-template.jpg', url: 'https://jesssubirats.github.io/comarketing/index.html', shows: 'Web app template that gives each new practice a co-branded patient page, so launching an account is a fill-in.' },
    { id: 'aba', title: 'ABA practice referral app', category: 'Market expansion', img: 'aba-vertical.jpg', url: 'https://jesssubirats.github.io/ABA-referrals/', shows: 'Web app that supports referrals from applied behavior analysis and autism-services practices, a new provider vertical.' },
    { id: 'gts-candidates', title: 'Testing specialist recruiting app', category: 'Recruiting', img: 'gts-candidate-hub.jpg', url: 'https://jesssubirats.github.io/gts-candidates/', shows: 'Web app for the hiring workflow: a pre-hire orientation that explains the embedded-specialist job so candidates self-select.' },
    { id: 'sam-candidates', title: 'Account manager recruiting app', category: 'Recruiting', img: 'sam-candidate-hub.jpg', url: 'https://jesssubirats.github.io/SAM-candidates/', shows: 'Web app that served as the entry point for account manager applicants during the 5 to 12 scale-up.' }
  ],

  resumes: [
    { id: 'strategy', featured: true, title: 'Healthcare Commercial Strategy & Go-to-Market', audience: 'Commercial strategy, go-to-market, market expansion, pricing and product commercialization roles.', file: 'Jessica_Subirats_Healthcare_Commercial_Strategy_and_Go_to_Market.pdf', updated: '2026-12-03', cases: ['insights', 'market-expansion', 'due-diligence', 'pricing-models'] },
    { id: 'ops', title: 'Commercial Operations & Sales Effectiveness', audience: 'Commercial operations, revenue operations, sales operations and enablement roles.', file: 'Jessica_Subirats_Commercial_Operations_and_Sales_Effectiveness.pdf', updated: '2026-12-03', cases: ['intelligence-dashboard', 'operations-scale'] },
    { id: 'partnerships', title: 'Healthcare Partnerships & Provider Growth', audience: 'Strategic partnerships, business development, provider and health-system growth roles.', file: 'Jessica_Subirats_Healthcare_Partnerships_and_Provider_Growth.pdf', updated: '2026-12-03', cases: ['reference-lab', 'marketing-demand'] },
    { id: 'sales', title: 'Healthcare Commercial & Sales Leadership', audience: 'Sales leadership and broad commercial leadership roles.', file: 'Jessica_Subirats_Healthcare_Commercial_and_Sales_Leadership.pdf', updated: '2026-12-03', cases: ['operations-scale', 'reference-lab'] }
  ],

  career: [
    { title: 'Regional Vice President of Sales', org: 'GeneID Advanced Molecular Diagnostics', dates: 'Feb 2025 – Aug 2026', where: 'Remote, multi-state · Reported to the CEO and COO',
      points: ['Redesigned recruiting and onboarding in HubSpot; the workflows and automation helped us go from one new rep a month at best to seven hires in eight weeks.', 'Expanded the field team from five to 12 account managers, increasing my direct reports from 10 to 17 across account management, business development, hiring and training, and patient support. Conducted performance assessments for 100+ embedded genetic testing specialists outside my direct-report line.', 'Directed commercial strategy for a portfolio whose estimated gross reimbursement potential at Medicare rates grew from approximately $17M in 2024 to $20M+ in 2026.', 'Conceived GeneID Insights, EMR criteria-based software, and owned the commercial and operational work from concept through launch and rollout.', 'Developed a reference laboratory partnership end to end with a large provider network, creating a new referral channel for genetic testing.', 'Built HubSpot CRM and forecasting across 36,000+ provider organizations and 47,000+ clinicians, plus web apps that tracked commercial performance.', 'Presented performance reviews, strategic recommendations and organizational proposals, including a compensation and role redesign, to the CEO and COO.'] },
    { title: 'Regional Sales Director', org: 'GeneID', dates: 'Dec 2023 – Feb 2025', where: 'Texas, Georgia, Kentucky, Maryland, West Virginia',
      points: ['Opened physician ordering accounts across primary care and women’s health, each with a testing specialist embedded in the practice.', 'Introduced pipeline reviews and forecasting across five states.', 'Redesigned provider onboarding, cutting go-live from about three weeks to seven days.', 'Promoted team members into senior sales and leadership roles.'] },
    { title: 'District Sales Manager', org: 'GeneID', dates: 'Oct 2022 – Dec 2023', where: 'Texas',
      points: ['Opened physician ordering accounts across primary care and OB/GYN.', 'Coached the field team through joint visits, performance reviews and pipeline management.'] },
    { title: 'Account Manager', org: 'GeneID', dates: 'Jan 2019 – Oct 2022', where: 'Houston, TX',
      points: ['Top Performing Account Manager company-wide in 2020, 2021 and 2022.', 'Built a new territory from the ground up.'] },
    { title: 'Founder and Healthcare Consultant', org: 'ClickMD Patients', dates: 'Apr 2015 – Jan 2019', where: 'Houston, TX',
      points: ['Advised physician practices, imaging centers, surgical facilities and hospitals on referral growth, patient acquisition and marketing.', 'Managed healthcare marketing programs above $500,000 a year, tracked on ROI and cost per acquired patient.', 'Won preferred vendor designation with Nobilis Health (2016–2017).', 'Organized and emceed a NASS 2016 seminar where spine startups presented to surgeons as prospective investors.'] },
    { title: 'Marketing Specialist', org: 'Houston Orthopedic & Spine Hospital', dates: 'Jul 2013 – Apr 2015', where: 'Houston, TX',
      points: ['Coordinated referral development for 26 orthopedic and spine surgeons.'] }
  ],
  education: 'BA, Psychology & Counseling · University of Wales Trinity Saint David',

  leadership: {
    philosophy: ['I set a high standard and expect accountability, and I believe high performance and healthy boundaries can coexist.', 'My job as a leader is clarity: clear expectations, attainable goals, defined ownership and steady communication, so people know what success looks like and have a realistic path to it.', 'Goals should stretch people, not set them up to fail. When the data says a target or a plan needs to change, I change it.'],
    reports: [['12', 'Account managers (5 before the seven June to August hires)'], ['1', 'Regional Director of Business Development'], ['2', 'Hiring and training team members'], ['2', 'Patient support staff, including the manager']],
    recommendations: [
      { quote: 'I was fortunate to have her as my manager and VP of Sales, and I can confidently say she is an exceptional leader. Jessica has a natural ability to bring people together and build a strong, connected team. She played a major role in developing sales tools, SOPs, training resources, and structured programs that supported onboarding, consistency, and team success.', who: 'Jessica Gray', role: 'National Director of Sales, International Responder Systems', rel: 'Reported directly to Jessica · November 2026' },
      { quote: 'Jessica is smart, resourceful, creative, and when she sets her mind on something, unstoppable. I’ve worked with Jessica over several years, as a business partner on multiple ventures, and previous to that, in a vendor/client relationship. She’s organized, competent, and fearless.', who: 'Lyle Johnson', role: 'Owner, First Creative', rel: 'Business partner and vendor · June 2022' },
      { quote: 'Jessica was a fantastic colleague. She is reliable, organized and ambitious. Jessica has creative ideas and was enthusiastic about tackling new projects.', who: 'Lisa Hartung Kittredge', role: 'Sales and Marketing Program Manager', rel: 'Colleague · June 2022' }
    ]
  }
};
