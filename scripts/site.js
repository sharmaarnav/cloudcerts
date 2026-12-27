// Names, page copy and suggested paths for CloudCerts.
'use strict';

const topic = (slug, name, title, intro) => ({ page: `topic/${slug}.html`, name, title, intro });

const issuers = {
  microsoft: { name: 'Microsoft', slug: 'azure-microsoft-certifications', intro: 'Azure, Microsoft 365, security, data and Power Platform exams. Microsoft retired more than a dozen in 2026 and moved much of the catalogue towards AI.' },
  aws: { name: 'AWS', slug: 'aws-certifications', intro: 'Foundational exams cost US$100, associate US$150, and professional and specialty US$300. Three of the exams changed version in late 2026.' },
  gcp: { name: 'Google Cloud', slug: 'google-cloud-certifications', intro: 'Sixteen certifications at three levels. Foundational and associate ones last three years. Most professional ones last two.' },
};

module.exports = {
  name: 'CloudCerts',
  base: 'https://cloudcerts.arnav.au/',
  checked: '2026-12',
  nav: [['All certifications', 'explore.html'], ['Paths by role', 'pathway.html'], ['Retired and replaced', 'changes.html'], ['About', 'about.html']],
  foot: '<p><a href="https://arnav.au/">Arnav Sharma</a> runs CloudCerts. It is independent of Microsoft, AWS and Google. Names and trademarks belong to their owners.</p><p>Exam details change, so confirm them with the provider before you pay.</p>',
  issuerWord: 'Provider',
  example: 'Try AZ-104, security or data',
  levels: { foundational: 'Foundational', business: 'Business', associate: 'Associate', professional: 'Professional', expert: 'Expert', specialty: 'Specialty' },
  issuers,
  issuerPage: (id) => `provider/${issuers[id].slug}.html`,
  domains: {
    architect: topic('cloud-architect-certifications', 'Architecture', 'Cloud architect certifications', 'Design exams from the three providers. Most people take an administrator or associate exam first.'),
    admin: topic('cloud-administrator-certifications', 'Administration', 'Cloud administrator certifications', 'For people who run cloud environments, Microsoft 365, Windows Server or Google Workspace.'),
    developer: topic('cloud-developer-certifications', 'Development', 'Cloud developer certifications', 'For developers. The Azure route changed in 2026, when AI-200 and AI-103 took over from AZ-204 and AI-102.'),
    devops: topic('devops-certifications', 'DevOps and SRE', 'DevOps certifications for Azure, AWS and Google Cloud', 'For people who build pipelines and keep services running.'),
    security: topic('cloud-security-certifications', 'Security', 'Cloud security certifications for Azure, AWS and Google Cloud', 'Provider security exams. For vendor-neutral ones such as CCSP, see CyberCerts.'),
    data: topic('data-and-ai-certifications', 'Data and AI', 'Cloud data and AI certifications', 'Data engineering, databases, machine learning and generative AI. This is the area that changed most in 2026.'),
    infrastructure: topic('cloud-infrastructure-networking-certifications', 'Infrastructure and networking', 'Cloud infrastructure and networking certifications', 'Compute, storage, networks, hybrid setups and SAP.'),
    business: topic('cloud-certifications-for-business-roles', 'Business roles', 'Cloud and AI certifications for business roles', 'For managers, analysts, consultants and sales staff. Most need no technical background.'),
  },
  exploreTitle: 'Azure, AWS and Google Cloud certifications list',
  exploreDescription: (n) => `${n} current Azure, Microsoft, AWS and Google Cloud certifications in one list, with exam codes, levels and prices. Filter by topic and compare up to three.`,
  changesTitle: 'Retired Azure, AWS and Google Cloud exams, and what replaced them',
  changesDescription: 'Retirement dates and replacements for AZ-204, AZ-500, AI-102, AI-900, DP-100, AZ-800, SAP-C02, DVA-C02 and other cloud exams, plus the ones retiring next.',
  changesIntro: 'If you were studying for one of these, or a job ad still lists it, this is the date it closed and the exam to look at now.',
  changesExtra: [
    '<a href="cert/dp-420.html">DP-420</a> became the Azure Cosmos DB AI Developer Associate on 6 October 2026.',
    '<a href="cert/mla-c01.html">AWS Machine Learning Engineer</a> moves to MLA-C02, in general release from 14 January 2027.',
    '<a href="cert/scs-c03.html">SCS-C03</a> took over from SCS-C02 for the AWS security specialty.',
    '<a href="cert/aip-c01.html">AIP-C01</a> and <a href="cert/aib-c01.html">AIB-C01</a> are the new AWS generative AI exams, for developers and for business roles.',
    '<a href="cert/gcp-paa.html">Google Professional Agentic Architect</a> is the newest Google Cloud certification.',
  ],
  pathTitle: 'Cloud certification paths by role',
  pathDescription: 'Suggested exam order for cloud architects, administrators, developers, DevOps, security, data and AI roles on Azure, AWS and Google Cloud, using current exams.',
  pathIntro: 'Suggested orders for Azure, AWS and Google Cloud, using only exams you can still book.',
  // Boxes in the diagrams get darker with the level
  levelShade: { l1: ['foundational', 'business'], l2: ['associate'], l3: ['professional', 'specialty'], l4: ['expert'] },
  start: {
    title: 'Where should I start?',
    ask: 'Which cloud does your employer use, or want?',
    arms: [
      { when: 'Azure', steps: ['az-900', 'az-104', { t: 'Pick a role', s: 'Architect, security, data or AI', c: 'key', href: 'pathway.html#azure-architect' }] },
      { when: 'AWS', steps: ['clf-c02', 'saa-c03', { t: 'Pick a role', s: 'Architect, DevOps, security or AI', c: 'key', href: 'pathway.html#aws-architect' }] },
      { when: 'Google Cloud', steps: ['gcp-cdl', 'gcp-ace', { t: 'Pick a role', s: 'Architect, security or data', c: 'key', href: 'pathway.html#gcp-architect' }] },
      { when: 'My job is not technical', steps: [{ t: 'Take one basics exam', s: 'For the cloud you use' }, { t: 'Business path', s: 'Then add an AI exam', c: 'key', href: 'pathway.html#business' }] },
    ],
    note: 'The first exam in each column needs no experience. Skip it if you already work with that cloud. For AI or data work, go straight to that path.',
  },
  roadNote: 'Each row is one job. Read it from left to right.',
  paths: [
    { id: 'azure-architect', name: 'Azure solutions architect', domains: ['architect'], intro: 'The usual Azure route from basics to design.', steps: [['az-900', 'Optional if you already use Azure.'], ['az-104', 'Hands-on administration. Microsoft requires it for the expert certification.'], ['az-305', 'The design exam.']] },
    { id: 'azure-administrator', name: 'Azure administrator', domains: ['admin', 'infrastructure'], intro: 'For people who run Azure day to day.', steps: [['az-900', 'Optional if you already use Azure.'], ['az-104', 'The core exam for this role.'], ['az-700', 'Networking in depth.'], ['az-802', 'Windows Server, on-premises and hybrid.']] },
    { id: 'azure-ai-developer', name: 'Azure AI and app developer', domains: ['developer'], intro: 'The route after AZ-204 and AI-102 retired in 2026.', steps: [['ai-901', 'AI basics on Azure, including Microsoft Foundry.'], ['ai-200', 'Cloud application development.'], ['ai-103', 'Building AI apps and agents.'], ['ai-300', 'Running models in production.']] },
    { id: 'azure-security', name: 'Azure security engineer', domains: ['security'], intro: 'The route after AZ-500 retired in August 2026.', steps: [['sc-900', 'Security and identity basics.'], ['sc-500', 'Cloud and AI security engineering.'], ['sc-300', 'Identity in depth.'], ['sc-100', 'Architecture level. Needs one associate security certification first.']] },
    { id: 'azure-data', name: 'Microsoft data engineer', domains: ['data'], intro: 'The route after DP-203 retired.', steps: [['dp-900', 'Data basics.'], ['dp-700', 'Data engineering on Microsoft Fabric.'], ['dp-300', 'Running SQL on Azure.']] },
    { id: 'aws-architect', name: 'AWS solutions architect', domains: ['architect'], intro: 'The most common AWS route.', steps: [['clf-c02', 'Optional if you already use AWS.'], ['saa-c03', 'The associate design exam.'], ['sap-c03', 'The professional exam, updated in November 2026.']] },
    { id: 'aws-devops', name: 'AWS developer and DevOps engineer', domains: ['developer', 'devops'], intro: 'For people who build on AWS and keep it running.', steps: [['clf-c02', 'Optional if you already use AWS.'], ['dva-c03', 'Development, updated in December 2026.'], ['soa-c03', 'Operations.'], ['dop-c02', 'The professional exam.']] },
    { id: 'aws-security', name: 'AWS security engineer', domains: ['security'], intro: 'Learn the platform first, then its security services.', steps: [['clf-c02', 'Optional if you already use AWS.'], ['saa-c03', 'A good base for the security exam.'], ['scs-c03', 'The security specialty.']] },
    { id: 'aws-ai', name: 'AWS data and AI', domains: ['data'], intro: 'For data and generative AI work on AWS.', steps: [['aif-c01', 'AI basics on AWS.'], ['dea-c01', 'Data engineering.'], ['mla-c01', 'Machine learning engineering.'], ['aip-c01', 'Generative AI development at professional level.']] },
    { id: 'gcp-architect', name: 'Google Cloud architect', domains: ['architect'], intro: 'From basics to design on Google Cloud.', steps: [['gcp-cdl', 'Optional if you already use Google Cloud.'], ['gcp-ace', 'Hands-on associate exam.'], ['gcp-pca', 'The professional design exam.'], ['gcp-paa', 'Designing with AI agents.']] },
    { id: 'gcp-security', name: 'Google Cloud security', domains: ['security'], intro: 'For security engineers and SOC staff on Google Cloud.', steps: [['gcp-ace', 'Hands-on associate exam.'], ['gcp-pcse', 'Securing Google Cloud.'], ['gcp-psoe', 'Running security operations.']] },
    { id: 'gcp-data', name: 'Google Cloud data and ML', domains: ['data'], intro: 'For data and machine learning work.', steps: [['gcp-adp', 'Associate level data work.'], ['gcp-pde', 'Data engineering.'], ['gcp-pmle', 'Machine learning engineering.']] },
    { id: 'business', name: 'Business and management roles', domains: ['business'], intro: 'Pick the provider your organization uses.', either: { 'az-900': 'If you use Azure', 'clf-c02': 'If you use AWS', 'gcp-gail': 'AI, from Google Cloud', 'aib-c01': 'AI, from AWS' }, steps: [['az-900', 'Azure basics.'], ['clf-c02', 'AWS basics.'], ['gcp-gail', 'Generative AI for leaders, from Google Cloud.'], ['aib-c01', 'AI strategy, from AWS. In beta.']] },
  ],
  about: (s) => `<p class="lede">A reference list of Azure, Microsoft, AWS and Google Cloud certifications. It is free and needs no account.</p>
<h2>What is in the list</h2><p>${s.live} certifications you can take now, and ${s.retired} retired ones that still show up in job ads and study plans.</p>
<h2>What "checked" means</h2><p>Every page was compared with what Microsoft, AWS or Google publishes in December 2026: whether the exam is live, its code, price and, where they publish them, the topics and their weights. Google does not publish topic weights on its certification pages or pass marks, so those are left out.</p>
<h2>Things to keep in mind</h2><ul><li>Prices are US list prices, before tax. They differ by country.</li><li>Suggested paths are this site's opinion, not a provider rule.</li><li>There are no affiliate links or paid listings.</li></ul>
<h2>Who runs it</h2><p><a href="https://arnav.au/aboutme/">Arnav Sharma</a>, a cybersecurity architect who writes about cloud, identity and AI security at <a href="https://arnav.au/">arnav.au</a>. If something is wrong or out of date, use the <a href="https://arnav.au/contact/">contact page</a>.</p>`,
  homeTitle: 'CloudCerts: Azure, AWS and Google Cloud certifications compared',
  homeDescription: 'Compare Azure, AWS and Google Cloud certifications by level, price and role. See which exams retired in 2026, what replaced them, and a suggested order.',
  homeH1: 'Azure, AWS and Google Cloud certifications, compared',
  homeIntro: (n) => `${n} exams you can book now, with prices, topics and requirements. More than 20 others have retired, many of them in 2026, so the list also shows what replaced them.`,
  guides: 'Longer articles on cloud, identity and AI security are on <a href="https://arnav.au/">arnav.au</a>. For CISSP, OSCP and other security certifications, see <a href="https://cybercerts.arnav.au/">CyberCerts</a>.',
};
