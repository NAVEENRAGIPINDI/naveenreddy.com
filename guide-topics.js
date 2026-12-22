// Public portfolio facts only. No remote inference or visitor tracking.
export const topics = {
  profile: ['About Naveen', 'Naveen Ragipindi is a NetSuite Functional Consultant and Administrator based in Hyderabad, India. He has 3+ years of experience supporting finance and operations teams, from ERP configuration to post-launch support.', '#about', 'View profile'],
  experience: ['Work history', 'Naveen has 3+ years of NetSuite experience. His portfolio lists Executive ERP at Bambino Agro Industries Limited since June 2025 and earlier consulting roles at ITrend Solutions and Amagi Media Labs.', '#experience', 'View experience'],
  skills: ['NetSuite skills', 'Naveen configures SuiteFlow approvals, roles and permissions, SuiteBuilder records and forms, CSV imports, saved searches and SuiteAnalytics dashboards. He also supports inventory, GST, TDS and financial close.', '#netsuite', 'Explore expertise'],
  cases: ['Case studies', 'Try two interactive examples. Change a vendor bill to see when a second approval is needed, or adjust an intercompany payable to find a variance. Both examples use sample data.', '#work', 'Try the examples'],
  certifications: ['Certifications', 'The portfolio lists three Oracle NetSuite credentials from October 2025 covering finance, AI foundations and BI & reporting. It also lists Oracle Cloud Infrastructure AI Foundations Associate from March 2026.', '#certs', 'View credentials'],
  integrations: ['Integrations', 'Naveen’s integration experience covers Salesforce, Shopify, HubSpot, Marketo, Concur and Avalara. His focus is functional configuration and testing across sales, commerce, expenses and tax.', '#integrations', 'View integrations'],
  contact: ['Contact Naveen', 'Use the contact form for a project or career opportunity. You can also reach Naveen by email, phone, WhatsApp or LinkedIn. He aims to reply within 24 hours.', '#contact', 'Get in touch'],
  resume: ['Download résumé', 'Naveen’s résumé is available as a PDF with his professional experience and NetSuite skills.', 'Naveen_Ragipindi_Resume_Updated.pdf', 'Download PDF'],
  availability: ['Availability', 'Naveen is based in Hyderabad, India (IST). His portfolio lists availability for new opportunities and remote work. Contact him to confirm a start date, shift or engagement terms.', '#contact', 'Discuss an opportunity'],
  approvals: ['Bill approvals', 'In the SuiteFlow example, a bill of ₹10,000 follows the standard approval route. Above ₹10,000 a second approver must review it. This threshold is an illustration for the portfolio.', '#work', 'Try the approval example'],
  finance: ['Finance & close', 'Naveen has supported month-end and year-end close, bank, AP, AR and intercompany reconciliation, and GST and TDS configuration. The OneWorld example compares a payable with a ₹50,000 receivable using sample data.', '#work', 'Try reconciliation'],
  reporting: ['Reporting', 'Naveen builds saved searches, KPI dashboards and reports to help teams trace exceptions to the underlying transaction. His portfolio also covers advanced PDF templates and SuiteAnalytics.', '#skills', 'View reporting skills'],
  inventory: ['Inventory', 'Naveen supports inventory, purchasing and sales processes, adapts NetSuite forms and records and validates master data imports. His Shopify experience includes product, stock and order data.', '#netsuite', 'Explore operations'],
  technical: ['Technical skills', 'Naveen focuses on functional configuration and testing. He lists foundational knowledge of SuiteScript 2.x, JavaScript, SuiteQL, REST and SOAP, along with Excel experience.', '#integrations', 'See technical background'],
  p2p: ['Procure to Pay', 'P2P covers requisition, purchase order approval, receipt, vendor bill and payment. The portfolio highlights matching the order, receipt and bill before payment.', '#processes', 'View P2P steps', 0],
  o2c: ['Order to Cash', 'O2C runs from the sales order and fulfilment through invoicing, payment and reconciliation. Compare quantities shipped and billed, then match payment to the invoice.', '#processes', 'View O2C steps', 1],
  r2r: ['Record to Report', 'R2R connects journal entries, reconciliations and intercompany review to period close and financial statements. Review unmatched balances and posting periods before close.', '#processes', 'View R2R steps', 2],
  private: ['Discuss directly', 'The portfolio does not publish private employment terms, rates or personal details. Please ask Naveen directly about your opportunity.', '#contact', 'Contact Naveen'],
  guide: ['How this works', 'This guide matches your question to prepared answers from Naveen’s public portfolio. It runs in this browser without an AI service or a stored chat history.'],
  help: ['Browse topics', 'I can help with Naveen’s profile, NetSuite work, certifications and contact options. Choose a topic below or ask a more specific question.']
};

const rules = [
  ['guide', /\b(claude|chatgpt|chatbot|how does this work|who are you|are you an ai|are you a bot)\b/],
  ['private', /\b(salary|compensation|ctc|rate[s]?|price|pricing|notice period|pay scale|birthday|dob|age|home address|fees?)\b/],
  ['resume', /\b(resume|cv|biodata|curriculum vitae|pdf download)\b/],
  ['contact', /\b(contact|email|e mail|reach|call|whatsapp|linkedin|phone|mobile|hire|hiring|connect|enquiry|get in touch|talk to)\b/],
  ['certifications', /\b(cert\w*|credential\w*|badges?|qualified|qualifications?|oci|ai foundations)\b/],
  ['availability', /\b(availab\w*|based|where is (naveen|he)|location|remote|timezone|time zone|hyderabad|shift|work from home|relocate|open to|start date)\b/],
  ['p2p', /\b(p2p|procure to pay|procurement to payment)\b/],
  ['o2c', /\b(o2c|order to cash)\b/],
  ['r2r', /\b(r2r|record to report)\b/],
  ['approvals', /\b(approv\w*|suiteflow|workflows?|vendor bills?)\b/],
  ['finance', /\b(financ\w*|ap|ar|gst|tds|tax\w*|oneworld|one world|reconcil\w*|month end|period close|accounting|intercompany|variance)\b/],
  ['integrations', /\b(integrat\w*|salesforce|shopify|hubspot|marketo|concur|avalara|crm)\b/],
  ['reporting', /\b(suiteanalytics|reports?|reporting|dashboards?|saved search\w*|kpis?|analytics)\b/],
  ['inventory', /\b(inventory|stock|procurement|operations|fulfil\w*|purchasing)\b/],
  ['technical', /\b(technical|suitescript|suiteql|script\w*|javascript|rest|soap|apis?|coding|developer|excel)\b/],
  ['cases', /\b(projects?|case stud\w*|examples?|demos?|portfolio|samples?|showcase)\b/],
  ['experience', /\b(experience\w*|years?|job history|bambino|amagi|itrend|employ\w*|companies|company|work history|worked|career|currently|current role|where does|current job)\b/],
  ['skills', /\b(skills?|netsuite|erp|suitebuilder|custom\w*|expert\w*|modules?|configure|configuration|permissions?|services?|speciali\w*|implementation\w*|what can \w+ do)\b/],
  ['profile', /^(hi|hey|hello|naveen|about|namaste)$|\b(who is|who s|about naveen|introduction|profile|what does|background|introduce)\b/]
];
export const starters = ['skills','experience','cases','certifications','resume','contact'];
export function matchQuestion(question) {
  const words = question.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,' ').trim();
  const matches = rules.filter(([,pattern]) => pattern.test(words)).map(([key]) => key);
  if (!matches.length) return 'help';
  if (matches.includes('cases') && /\b(case stud\w*|examples?|demos?)\b/.test(words) &&
      !matches.some(k => ['private','contact','resume','approvals','finance'].includes(k))) return 'cases';
  if (matches.includes('experience') && /\b(how long|years?|how much experience)\b/.test(words) &&
      !matches.includes('private')) return 'experience';
  return matches[0];
}
