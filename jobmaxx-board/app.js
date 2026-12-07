/* ---------------------------------------------------------------
   #jobmaxx board
   Every unique posting in #jobmaxx between Dec 3 20:18 and
   Dec 7 05:38 UTC 2026. Timestamps are decoded from the Discord
   snowflake IDs, so they are exact to the second.
---------------------------------------------------------------- */
const GUILD = "1201599379795087360";
const CHANNEL = "1540110657662230588";
const EPOCH = 1420070400000n;

const RAW = {
  "Anthropic": [
    ["Manager, Strategic Account Executive, Semiconductors & High Tech", "1578537607766351893"],
    ["Manager, Strategic Account Executive, Manufacturing", "1578537604926677007"],
    ["Manager, Strategic Account Executive, Industrials", "1578537603542679603"],
    ["Manager, Strategic Account Executive, Energy & Resources", "1578537601386807457"],
    ["Strategic Account Executive, Gaming", "1578540112256700467"],
    ["Commercial Counsel, Procurement", "1578551687898075297"],
    ["Offensive Hardware Security Engineer, Platform Security", "1578561763035709652"],
    ["Product Policy Manager, Technical Policy", "1578563264227573781"],
    ["Safeguards Enforcement Lead, Integrity & Authenticity", "1578577356837363885"],
    ["Safeguards Enforcement Analyst, Elections", "1578577860363559026"],
    ["Administrative Business Partner, Reinforcement Learning", "1578579873364975708"],
    ["Safeguards Enforcement Analyst, Child Safety Evaluations", "1578580376803352668"],
    ["Global Partner Community & Engagement Lead", "1578611582500610079"],
    ["Product Marketing Manager, Integrations and Partners for Claude Apps", "1578638762261618855"],
    ["Frontend Chip Design Engineer", "1578525515596431471"],
    ["Red Team Engineer, Safeguards", "1578522998573371445"],
    ["Strategy & Operations, Public Benefit", "1578516457288110212"],
    ["Director, Tax Policy and Special Projects", "1578458603847946342"],
    ["Security Software Engineer, Claude Code", "1578474680313192521"],
    ["Policy Communications Manager, DC", "1578435421917020313"],
    ["Manager, Account Executive - Strategic AI Native Businesses", "1578436432585031681"],
    ["IP Counsel, Copyright", "1578344321638465578"],
    ["Safeguards Enforcement Analyst, CBRNE Evaluations", "1578227555633201233"],
    ["Safeguards Enforcement Analyst, Integrity & Authenticity Evaluations", "1578228055141257379"],
    ["Partner Sales Manager, Beneficial Deployments", "1578183765287641284"]
  ],

  "Google": [
    ["Principal, Office of the Platforms and Devices CISO", "1578549255285641297"],
    ["Data Center Technician II (Weekend Shift)", "1578533654576107541"],
    ["AI Sales Specialist III, Telco, Google Cloud", "1578533651870781545"],
    ["Cloud Workforce Planning Analyst", "1578526112609472664"],
    ["Solutions Engineer, Chrome Scaled Solutions, gUP Chrome and Web Ecosystem, gTech", "1578526110428172340"],
    ["Events Marketing Manager, Energy and Infrastructure", "1578526105147539650"],
    ["Technical Program Manager II, Enterprise Networking, Google Finance", "1578526102643806341"],
    ["Technical Program Manager III, Workspace Monetization, Google Workspace", "1578518066470592529"],
    ["Staff Engineering Analyst, Trust and Safety RAI Testing, Scaled Testing", "1578518063563939975"],
    ["Senior Visual Systems Designer, Geo Makers", "1578518062167236690"],
    ["Technical Program Manager, AI Enablement, Regional Portfolio Planning", "1578518059390337137"],
    ["Data Cloud Sales Specialist II, Google Cloud", "1578518056572035199"],
    ["Software Engineer III, Infrastructure, Google Cloud Networking", "1578495404947800230"],
    ["Technical Program Manager III, Software Engineering, Platforms and Devices", "1578495403056431215"],
    ["Software Engineer III, Infrastructure, Search", "1578488358005383169"],
    ["Senior Software Engineer, AI/ML GenAI, Google Ads", "1578488355979788381"],
    ["Technical Program Manager II, Data and Technology, Global Sustainability", "1578458156365914156"],
    ["Senior Technical Program Manager I, Network Infrastructure Planning, Google Cloud", "1578458154679664812"],
    ["Staff Security Engineer Manager, Red Team", "1578450607348391947"],
    ["Software Engineer, Core Query Optimization", "1578450604299128914"],
    ["Senior Software Engineer, Embedded Systems/Firmware, Platforms and Devices", "1578443057303650426"],
    ["Senior Technical Program Manager I", "1578427960703320197"],
    ["Senior Design Verification Engineer, Cloud TPU", "1578427958983659665"],
    ["Staff Engineer, PCBA DFM, Hardware", "1578427956852690985"],
    ["Senior Strategy and Operations Principal", "1578420914541039668"],
    ["Principle Strategic Agency Manager, Google Customer Solutions", "1578420911101710580"],
    ["Deal and Spend Governance Advisor", "1578420908782133352"],
    ["Director Principal Technical Program Manager, Delivery Enablement and Field Integration, Global Data Centers", "1578412867735130195"],
    ["Director, Strategy and Business Operations, Modular Infrastructure, Global Data Centers", "1578412865025478779"],
    ["Principal Engineer, Data Center Controls", "1578412863524049008"],
    ["Director, Software Engineering, Global Network Operations", "1578412861670035559"],
    ["Principal Engineer, NetSoft", "1578412858146816075"],
    ["SLED Sales Director, Google Public Sector, US West", "1578412856397799486"],
    ["Executive Advisor, Office of the VP, Google Cloud Consulting", "1578405813817581701"],
    ["Manager, Program Management I, Equipment Supply Chain, Google Data Centers", "1578405810630033409"],
    ["Field Sales Representative II, Startups, Cloud", "1578405809119953098"],
    ["Operations Manager, Sensitive Verticals, Trust and Safety, Google Play", "1578397758853873738"],
    ["Staff UX Quantitative Researcher, Search Verticals AI Quality", "1578397756161130581"],
    ["Senior Leadership Technical Program Manager, AI Product Development Lifecycle, Core Systems", "1578390209702137977"],
    ["Senior Product Manager, Google Cloud Databases", "1578390207026171956"],
    ["Senior Product Manager, Search Platforms, Agentic Access Security", "1578382670226784378"],
    ["Staff Software Engineer, Gemini", "1578382665357467660"],
    ["Administrative Business Partner, Global Server Operations", "1578382663717232741"],
    ["Data Center Technician", "1578382661590982769"],
    ["Forward Deployed Developer II, Generative AI, Google Cloud", "1578382660085092502"],
    ["Product Manager, Hiring and Onboarding", "1578382658482741351"],
    ["Senior Technical Program Manager, AI/ML, Google Research", "1578375106554630217"],
    ["Product Marketing Manager, AI Safety, Global AI Marketing", "1578374618765590660"],
    ["Staff Software Engineer, Performance", "1578374606086213756"],
    ["Customer Engineering Manager, Startups, Google Cloud", "1578367566802460805"],
    ["Software Engineer III, BigQuery BigSearch", "1578367565049110609"],
    ["Staff Product Data Scientist, G1", "1578367563631427635"],
    ["Data Center Facilities Technician", "1578367560360132639"],
    ["Platform Customer Engineer, Startups, Google Cloud", "1578367558938140704"],
    ["Technical Program Manager II, Colocation Infrastructure, Cloud Networking", "1578367556631142603"],
    ["Staff Software Engineer, Engineering Productivity, Google Cloud Business Platform", "1578360012818874369"],
    ["Senior Staff Software Engineer, Google Open Source Security Team", "1578360010721726585"],
    ["Executive Operations Lead, Office of the VP, Google Cloud Consulting", "1578360009375613183"],
    ["Senior Software Engineer, Embedded Systems, Silicon", "1578360007001509982"],
    ["Product Support Manager, Product Support Excellence", "1578352466112815148"],
    ["Security Sales Specialist II, Google Cloud", "1578352464510582835"],
    ["TPU Validation Manager", "1578352462505451554"],
    ["Strategy and Operations Lead, Devices and Services", "1578352461058678845"],
    ["Senior CPU RTL Engineer, Silicon", "1578352459368103971"],
    ["UX Design Manager, Google Ad Manager", "1578352456822423625"],
    ["Privacy Assurance Testing Lead", "1578344927933235331"],
    ["Senior Staff UX Designer, Ask and Answer", "1578344925957988453"],
    ["Digital Strategy Lead, Accelerated Growth, Google Customer Solutions", "1578344923919548538"],
    ["Design Verification Engineer, Google Cloud", "1578344921021288450"],
    ["Area Security Manager, Data Center Supply Chain, Warehousing Security (English)", "1578337860782653562"],
    ["Senior Product Manager, Commerce, Google Store", "1578329823233966171"],
    ["Staff Software Engineer, Google Data Center Planning", "1578329810231365743"],
    ["Low Power Design Methodology and Optimization Engineer", "1578329807396012125"],
    ["Senior Research Scientist, Prediction Models", "1578322773011464204"],
    ["Software Engineer III, Infrastructure, Google Distributed Cloud", "1578322771249725481"],
    ["Technical Program Manager III, Change Governance, Google Data Centers", "1578322767223328779"],
    ["Program Manager III, Supply Planning, Cloud Supply Chain", "1578322764400427009"],
    ["Senior Staff Software Engineer, ML Performance, GPU", "1578322761250771046"],
    ["Technical Program Manager, AI Foundations Context, Core", "1578314729380651051"],
    ["Manager II, Customer Engineering, Google Cloud", "1578314727304597569"],
    ["UX Program Manager, Payments Platform", "1578314725341532222"],
    ["Technical Program Manager III, Network Infrastructure Planning, Google Cloud", "1578314720648106027"],
    ["Customer Engineer, Startups, Google Cloud", "1578314717795975219"],
    ["Research Data Scientist, Ads Insights", "1578314708484759645"],
    ["Data Center Technician II, AI Infrastructure", "1578307168766132317"],
    ["Senior Product Manager, AI Developer Platform, Search", "1578307165222076490"],
    ["Data Center Facilities Manager", "1578307159643656315"],
    ["Technical Program Manager II, Fiber Construction, Cloud Networking", "1578299608701075528"],
    ["Senior Security Engineer, Digital Forensics", "1578156163642564783"],
    ["Field Solutions Architect IV, AI Infrastructure, Google Cloud", "1578156175478886401"],
    ["Technical Program Manager I, Colocation Infrastructure, Cloud Networking", "1578156176984772629"],
    ["Principal Engineer, Cloud Storage Capacity", "1578163715419803784"],
    ["Technical Program Manager III, Capacity and Supply Allocation, Google Cloud", "1578163718318063650"],
    ["Data Center Technician II", "1578307163246432368"]
  ],

  "Ramp": [
    ["Senior Brand Designer, Product Launches", "1578538116686417921"],
    ["Creative Lead, Product Launches", "1578538620070137967"],
    ["Staff Motion Designer, Growth", "1578541645815619745"],
    ["Staff Web Designer", "1578541647808041154"],
    ["Senior Web Designer, Growth", "1578542647277265090"],
    ["Creative Director - Campaigns", "1578535606055604346"],
    ["Customer Activation Manager, Commercial - Canada", "1578510433659125963"],
    ["Technical Consultant, NetSuite | Commercial", "1578178749109903415"],
    ["Technical Consultant, Sage Intacct | Mid-Market", "1578179252409344042"],
    ["Technical Consultant, Business Central | Mid-Market", "1578179755994259620"],
    ["Technical Consultant, Workday Financial Planning | Enterprise", "1578180258694299649"],
    ["Technical Consultant, S/4HANA | Enterprise", "1578180765894840454"],
    ["Technical Consultant, NetSuite | Strategic", "1578181769331609682"]
  ],

  "OpenAI": [
    ["Data Scientist, Experimentation Partnerships", "1578541519319867462"],
    ["Software Engineer, Safety Data Flywheel", "1578548061192462422"],
    ["Engineering Manager, AI for Law", "1578554101468500200"],
    ["Strategic Intelligence Analyst, Model Behavior and Alignment", "1578500753922850817"],
    ["Strategic Intelligence Analyst, Weapons and Violent Activities", "1578500756162744361"],
    ["Product Manager, ChatGPT Sites", "1578517358992162909"],
    ["Lead, Cash Planning & Strategic Operations", "1578499239699415173"],
    ["M&A Recruiter, People", "1578500246508540055"],
    ["Program Manager, Technology Capital Builds", "1578159501243060375"],
    ["Executive Sourcer", "1578202786363871408"],
    ["Hardware Design Engineer, AI for Chip Design", "1578226444495097858"]
  ],

  "Harvey": [
    ["GTM Product Enablement Manager", "1579239775624232971"],
    ["Senior Product Security Engineer", "1579279538628591819"],
    ["Staff Product Security Engineer", "1579312756786466868"],
    ["Senior Solutions Architect", "1578495370856636609"],
    ["People Business Partner, Customer Success", "1578265858017591358"]
  ],

  "Gusto": [
    ["Head of Content", "1578546610336563210"],
    ["Senior Recruiter, Product + Data", "1579365503854579854"],
    ["Senior Recruiting Manager, Product/Design & Data", "1579366007242358805"],
    ["CX Business Recruiter", "1578256194512883804"]
  ],

  "Roblox": [
    ["Executive Business Partner, Data, Science and Analytics", "1578559183215792309"],
    ["Director, Brand Designer (Short Term)", "1578507341739991061"],
    ["Senior Software Engineer - Compute", "1578502309334229116"],
    ["Senior Network Engineer, Backbone/ Edge Network", "1579185308979691633"],
    ["Senior Product Manager, Wallets", "1578493752064876753"],
    ["Senior Technical Recruiter", "1578494759398416415"],
    ["Client Partner, Sales – Media & Video Solutions", "1578451977036111946"]
  ],

  "Cloudflare": [
    ["Senior Growth Marketing Manager", "1578560222677569608"],
    ["Senior Enterprise Account Executive - Brazil", "1578531031349203119"],
    ["Senior Customer Engineer, Enterprise - NYC Metro", "1578490765221564449"],
    ["Senior Customer Engineer, Enterprise - Philadelphia", "1578491268386791635"],
    ["Senior Customer Engineer, Denver/Las Vegas/Utah", "1578495799028093009"],
    ["Technical Writer", "1578235082999865495"]
  ],

  "Zscaler": [
    ["Sales Account Executive - Majors", "1579192923659182142"],
    ["Regional Sales Operations Manager", "1578503380488429763"],
    ["Account Executive - Enterprise, Michigan", "1578513448260866084"],
    ["Senior Sales Engineer - Eastern Canada", "1578480227888271561"],
    ["Retention Growth Manager", "1578151060738932920"],
    ["Sr Staff Software Engineer- Go/Java (Service Platform & Orchestration)", "1578175221012369532"],
    ["Sr Staff Site Reliability Engineer (Production Engineer)- Federal", "1578176224575102979"]
  ],

  "Instacart": [
    ["Sr. MarTech Platform Strategist, Integrated Programs", "1578561647172132867"],
    ["Senior Software Engineer I - Data Infrastructure, Data Governance and Foundations Team", "1578500746088022119"],
    ["Retail Partner Lead", "1578520373840969739"],
    ["Senior Software Engineer II - Data Infrastructure, Data Governance and Foundations Team", "1578184663837577410"],
    ["Senior Software Engineer II - Ads Data Solutions Engineering", "1578167548929769574"],
    ["Senior Technical Account Manager", "1578180635275821217"],
    ["Global Security & Risk Management Program Manager", "1578184158600106006"],
    ["Software Engineer II, - Ads", "1578463499179393267"]
  ],

  "Reddit": [
    ["Senior Client Account Executive, Mid-Market (B2C Services)", "1578543608015888505"],
    ["Client Account Executive, Mid-Market (B2C Services)", "1578552622313504782"],
    ["Senior Manager, Growth Marketing Strategy & Analytics", "1578421256569618493"],
    ["Senior Client Account Executive, Mid-Market (Shopping Goods)", "1578486185133875328"],
    ["Engineering Manager, Reddit Perspectives", "1578154502215700722"],
    ["Engineering Manager, Ad Formats Foundation", "1578187717421039782"],
    ["Senior Client Account Executive, Mid-Market Sales (Signature Goods)", "1578189227848372309"]
  ],

  "Okta": [
    ["Sr. Director, Auth0 Product Marketing", "1578562265366667296"],
    ["Software Engineer II, Streaming Foundations", "1578524517272387597"],
    ["Staff Software Engineer", "1578490293521747989"],
    ["Lead Technical Recruiter, Federal", "1578474691658649726"],
    ["Key Accounts Director", "1578468147084664915"],
    ["Senior Software Engineer, OIN", "1578158605260169356"],
    ["Physical Security System Program Manager", "1578193839464914996"]
  ],

  "Brex": [
    ["Finance Manager, Commissions", "1578511882602680320"],
    ["Manager, Banking Specialists", "1578468093838233726"],
    ["GTM Systems Lead", "1578496782906822769"],
    ["Sales Manager, Small Business", "1578151508904640716"],
    ["Senior Solutions Architect", "1578143958075449415"],
    ["Analyst, Banking Operations (Domestic)", "1578149494971830446"]
  ],

  "Dropbox": [
    ["Senior Field Event Marketing Manager", "1578532478581215344"],
    ["Compliance Program Manager", "1578456981457469644"],
    ["Strategic Account Executive, DBX Platform", "1578413192831565988"],
    ["Senior Developer Support Engineer, Object Storage", "1578452451370205238"],
    ["Customer Success Business Operations Manager", "1578195761135620297"],
    ["Technical Account Manager", "1578195762607693835"]
  ],

  "Asana": [
    ["Enterprise Account Executive", "1578501331692429406"],
    ["Contract Negotiator", "1578511399158808667"],
    ["Emerging Enterprise Account Executive, SLED", "1578528510006263841"]
  ],

  "Databricks": [
    ["Deployment Strategist - AMER Industries", "1578536476625600618"],
    ["Specialist Solutions Architect - Data Engineering (Digital Native Business)", "1578500740781973505"],
    ["Named Hunter Account Executive", "1578488158058971330"]
  ],

  "Verkada": [
    ["Solutions Engineer", "1578529037373022228"],
    ["Enterprise Account Executive (Toronto)", "1578453537531109530"],
    ["Customer Success Manager – Federal Executive Protection and Residential Security", "1578484744948289651"],
    ["GRC Engineer", "1578193825950597147"]
  ],

  "Lyft": [
    ["Senior Program Manager, SCC", "1578461529349554319"],
    ["Data Engineer - Corporate Data, Analytics & AI", "1578432340336578734"],
    ["Senior Product Manager, Customer Care Platform & Data", "1578450959657599160"],
    ["Autonomous Vehicle Technician Training Manager", "1578221956019265691"],
    ["Program Manager, AV Operations Launch", "1578223461611077776"],
    ["Autonomous Vehicle Service Associate", "1578191756770545686"]
  ],

  "Discord": [
    ["Senior Litigation Counsel", "1578543625380307087"],
    ["Staff Scaled Abuse Scientist", "1578159044898717850"]
  ],

  "Coinbase": [
    ["Counsel - Institutional", "1578517873486205182"],
    ["Software Engineer", "1578452944033161369"],
    ["Senior Data Scientist, Platform", "1578154477620301905"],
    ["Senior Software Engineer, Test Infrastructure", "1578182662886002891"],
    ["Cyber Defense & Response Engineer", "1578143404355887135"]
  ],

  "Stripe": [
    ["People Process Optimization Specialist", "1578470049755304058"],
    ["Product Lead, Authorization Boost", "1578497745222770821"],
    ["Partner Events Manager", "1578156986522927125"]
  ],

  "Affirm": [
    ["BSA Compliance Lead - Affirm Bank", "1578867227246207139"],
    ["Revenue Enablement Lead", "1578453000987476042"],
    ["Staff Software Engineer, Full Stack (App Experience)", "1578454004596211784"],
    ["Software Engineer I, Backend", "1578492256896159785"],
    ["Customer Advocacy Associate II", "1578431356172632218"],
    ["GTM Enablement Lead", "1578500317559914589"],
    ["Manager, Software Engineering (Capacity Modeling)", "1578426825695301715"]
  ],

  "MongoDB": [
    ["Manager, Executive Assistant, Product & Technology", "1578530056911851583"],
    ["Senior Financial Analyst", "1578529545919664149"]
  ],

  "Samsara": [
    ["Engagement Services Manager", "1578546604607013005"],
    ["Director, Finance", "1578515901668655175"],
    ["Implementation Consultant", "1578382522587414610"]
  ],

  "Datadog": [
    ["Regional Manager, Sales Engineering - Key Accounts (Central)", "1578485737068826841"],
    ["Senior Sales Engineer - Key Accounts", "1578485739765633137"]
  ],

  "Pinterest": [
    ["Compliance Lead", "1578484677985968271"],
    ["Data Science Manager II, Content", "1578146952762228767"],
    ["Data Science Manager II, Search Quality & Intelligence", "1578146954712711309"]
  ],

  "Twitch": [
    ["Applied Scientist II, Community", "1578482168647258164"],
    ["Software Engineer I, Ads", "1578482672030851224"]
  ],

  "Duolingo": [
    ["Staff Product Manager, Conversational AI", "1578514363046822112"],
    ["Manager, Strategy and Business Operations", "1578175127911399538"],
    ["Learning Designer, Indian Languages", "1578177644158255105"]
  ],

  "Docker": [
    ["Cloud Alliances Director", "1578189882080235633"],
    ["[CONTRACT] Part-Time Finance Data Analyst", "1578200454368592014"],
    ["Principal Software Engineer, Runtime (Seattle Preferred)", "1578203974824362198"]
  ],

  "Chime": [
    ["Software Engineer", "1578483704085487688"],
    ["Senior Manager, People Technology", "1578494780621721701"]
  ],

  "GitLab": [
    ["Site Reliability Engineer, Infrastructure Platforms (Intermediate to Staff)", "1578537508726382604"],
    ["Senior Staff SRE, Architecture Engineering: Hosted Runners", "1578528948260708504"],
    ["Strategic Account Executive, Financial Services - US West", "1578414695885312041"],
    ["Commercial Account Executive, Named - East", "1578156493654720597"]
  ],

  "Virtu Financial": [
    ["Business Development Analyst", "1578509539790159983"],
    ["Internship - Trading Operations Analyst", "1578517090954903814"]
  ],

  "DeepMind": [
    ["Software Engineer, Monetization Engineering, DeepMind", "1578374625077764199"],
    ["Technical Program Manager, Antigravity Product and Partner Programs, DeepMind", "1578329830124945451"]
  ],

  "Flexport": [
    ["Software Engineer II, Warehouse Management Systems", "1578554675290968155"],
    ["Supervisor, North America Gateway Operations", "1578593933582409941"],
    ["Product Manager, Client Experience", "1578519443103817912"]
  ],

  "Notion": [
    ["Program Manager, Digital and Scaled Outcomes (Customer Success)", "1578560268860915764"],
    ["Software Engineer, Trust & Safety", "1578157115543920731"]
  ],

  "Point72": [["Product Manager, Intelligence", "1578478313222185021"]],
  "Perplexity": [["Design Communications Editor", "1578468676741365851"]],
  "Warp": [["People Operations", "1578439012878651473"]],
  "PostHog": [["Talent Partner", "1578358461211738113"]],
  "Vanta": [["Product Marketing Manager, Technical", "1578444043262885969"]],
  "Elastic": [["Event Marketing Manager", "1578146505016213639"]],
  "Robinhood": [["Investor Relations, Senior Manager", "1578523427151806557"]],
  "Cohere": [["Senior Analyst, Product & Tech", "1578503428814930153"]],
  "Jump Trading": [["Data Operations Lead", "1578426464293093499"]]
};

/* ---------------- classification ---------------- */

const FN_ORDER = [
  "Engineering", "Data & Research", "Product", "Design", "Marketing",
  "Sales & GTM", "Security", "Legal & Policy", "People & Recruiting",
  "Finance", "Customer Success", "Program & Ops", "Other"
];

const LV_ORDER = ["Intern", "Entry", "Mid", "Senior", "Staff", "Principal", "Manager", "Director", "Exec"];

const FN_COLOR = {
  "Engineering": "#79c0ff",
  "Data & Research": "#7ee787",
  "Product": "#ffb454",
  "Design": "#ff7b9c",
  "Marketing": "#c9a7ff",
  "Sales & GTM": "#f5c86b",
  "Security": "#ff6b6b",
  "Legal & Policy": "#9aa7ff",
  "People & Recruiting": "#6ee7d7",
  "Finance": "#a3e635",
  "Customer Success": "#5eead4",
  "Program & Ops": "#94a3b8",
  "Other": "#8b93a3"
};

const FN_RULES = [
  ["Sales & GTM", /account executive|account manager|key accounts|\bsales\b/],
  ["Legal & Policy", /counsel|litigation|negotiator|\bpolicy\b|compliance|\blegal\b|\bbsa\b/],
  ["People & Recruiting", /recruit|talent|sourcer|\bpeople\b|human resources/],
  ["Finance", /finance|financial|\btax\b|investor relations|accounting|treasury|commission|cash planning|banking|trading|governance|spend/],
  ["Design", /designer|\bux\b|\bui\b|creative|motion|visual systems/],
  ["Data & Research", /data scientist|data science|research scientist|applied scientist|\banalyst\b|analytics|data engineer|data infrastructure|data operations|research data/],
  ["Product", /product manager|product lead|product owner/],
  ["Marketing", /marketing|communications|\bcontent\b|\bevents?\b|growth/],
  ["Customer Success", /customer success|customer support|technical account|advocacy|implementation consultant|engagement services|product support|support manager/],
  ["Security", /security|\bciso\b|red team|cyber|forensic|\bgrc\b|abuse|safeguards|enforcement|privacy/],
  ["Sales & GTM", /\bgtm\b|partner|business development|solutions architect|solutions engineer|customer engineer|field solutions|strategist|enablement|alliances|activation|hunter/],
  ["Program & Ops", /operations|program manager|program management|project manager|supply chain|facilities|technician|logistics|supervisor|strategy|strategic|business partner|advisor|executive assistant/],
  ["Engineering", /engineer|developer|\bsre\b|architect|software|hardware|silicon|chip|\brtl\b|pcba|\btpu\b|validation|firmware/]
];

const FN_FIX = {
  "Technical Writer": "Marketing",
  "Design Communications Editor": "Design",
  "Business Development Analyst": "Sales & GTM",
  "Retention Growth Manager": "Sales & GTM",
  "Executive Business Partner, Data, Science and Analytics": "Program & Ops"
};

const LEVEL_FIX = {
  "Site Reliability Engineer, Infrastructure Platforms (Intermediate to Staff)": "Mid–Staff",
  "Executive Advisor, Office of the VP, Google Cloud Consulting": "Senior",
  "Executive Operations Lead, Office of the VP, Google Cloud Consulting": "Senior"
};

function classifyFn(title) {
  if (FN_FIX[title]) return FN_FIX[title];
  const s = title.toLowerCase();
  for (const [name, re] of FN_RULES) if (re.test(s)) return name;
  return "Other";
}

function classifyLevel(title) {
  if (LEVEL_FIX[title]) return LEVEL_FIX[title];
  const s = title.toLowerCase();
  if (/\bintern(ship)?\b/.test(s)) return "Intern";
  if (/\bchief\b|\bvp\b|vice president|\bhead of\b|\bpresident\b/.test(s)) return "Exec";
  if (/\bdirector\b/.test(s)) return "Director";
  if (/\bprincipal\b/.test(s)) return "Principal";
  if (/\bstaff\b/.test(s)) return "Staff";
  if (/\bmanager\b|\blead\b|\bsupervisor\b|\bhead\b/.test(s)) return "Manager";
  if (/\bsenior\b|\bsr\.?\b/.test(s)) return "Senior";
  if (/\bassociate\b|\bentry\b|\bjunior\b|\bcoordinator\b|\bassistant\b/.test(s)) return "Entry";
  return "Mid";
}

/* ---------------- rows ---------------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function pad(n) { return n < 10 ? "0" + n : "" + n; }

const ROWS = [];
for (const company of Object.keys(RAW)) {
  for (const [title, id] of RAW[company]) {
    const ts = Number((BigInt(id) >> 22n) + EPOCH);
    const d = new Date(ts);
    ROWS.push({
      title,
      company,
      id,
      ts,
      fn: classifyFn(title),
      lv: classifyLevel(title),
      day: d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()),
      dayLabel: MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(),
      when: MONTHS[d.getUTCMonth()] + " " + d.getUTCDate() + " · " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes())
    });
  }
}

ROWS.sort((a, b) => b.ts - a.ts);

/* ---------------- state ---------------- */

const state = { q: "", co: "", fns: new Set(), lvs: new Set(), days: new Set(), sort: "new" };
const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const postURL = (id) => `https://discord.com/channels/${GUILD}/${CHANNEL}/${id}`;
const countBy = (key) => ROWS.reduce((m, r) => (m[r[key]] = (m[r[key]] || 0) + 1, m), {});

/* ---------------- header + chips ---------------- */

function renderHeader() {
  const companies = new Set(ROWS.map((r) => r.company));
  const days = [...new Set(ROWS.map((r) => r.day))].sort();
  const newest = ROWS[0];
  const oldest = ROWS[ROWS.length - 1];
  $("#stats").innerHTML = [
    [ROWS.length, "roles"],
    [companies.size, "companies"],
    [days.length, "days"],
    [FN_ORDER.filter((f) => ROWS.some((r) => r.fn === f)).length, "functions"]
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  $("#footline").innerHTML = `Scraped from <strong>#jobmaxx</strong> (BOUBERS) · ${oldest.dayLabel} ${oldest.when.split("· ")[1]} → ${newest.dayLabel} ${newest.when.split("· ")[1]} UTC · <strong>${ROWS.length}</strong> unique postings across <strong>${companies.size}</strong> companies.`;
}

function renderChips() {
  const fnCounts = countBy("fn");
  $("#fnChips").innerHTML = FN_ORDER
    .filter((f) => fnCounts[f])
    .map((f) => `<button class="chip" type="button" data-fn="${esc(f)}" aria-pressed="false" style="--c:${FN_COLOR[f]}"><span class="sw"></span>${esc(f)}<span class="n">${fnCounts[f]}</span></button>`)
    .join("");

  const lvCounts = countBy("lv");
  $("#lvChips").innerHTML = LV_ORDER
    .filter((l) => lvCounts[l])
    .map((l) => `<button class="chip" type="button" data-lv="${esc(l)}" aria-pressed="false" style="--c:#8b93a3">${esc(l)}<span class="n">${lvCounts[l]}</span></button>`)
    .join("");

  const dayCounts = countBy("day");
  const dayLabel = Object.fromEntries(ROWS.map((r) => [r.day, r.dayLabel]));
  $("#dayChips").innerHTML = Object.keys(dayCounts)
    .sort()
    .map((d) => `<button class="chip" type="button" data-day="${d}" aria-pressed="false" style="--c:#79c0ff">${dayLabel[d]}<span class="n">${dayCounts[d]}</span></button>`)
    .join("");
}

function renderCompanySelect() {
  const counts = countBy("company");
  const list = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  $("#company").innerHTML = `<option value="">All companies (${ROWS.length})</option>` +
    list.map((c) => `<option value="${esc(c)}">${esc(c)} (${counts[c]})</option>`).join("");
}

function renderSidebars() {
  const co = countBy("company");
  const top = Object.keys(co).sort((a, b) => co[b] - co[a]).slice(0, 9);
  const max = co[top[0]] || 1;
  $("#topco").innerHTML = top.map((c) => `
    <button class="bar" type="button" data-co="${esc(c)}">
      <span class="fill" style="width:${Math.max(6, (co[c] / max) * 100)}%"></span>
      <b>${esc(c)}</b><span class="n">${co[c]}</span>
    </button>`).join("");

  const fn = countBy("fn");
  const fns = FN_ORDER.filter((f) => fn[f]).sort((a, b) => fn[b] - fn[a]);
  const fmax = fn[fns[0]] || 1;
  $("#fnbars").innerHTML = fns.map((f) => `
    <button class="bar" type="button" data-fnbar="${esc(f)}">
      <span class="fill" style="width:${Math.max(6, (fn[f] / fmax) * 100)}%;background:linear-gradient(90deg,${FN_COLOR[f]}33,${FN_COLOR[f]}0a)"></span>
      <b>${esc(f)}</b><span class="n">${fn[f]}</span>
    </button>`).join("");
}

/* ---------------- grid ---------------- */

function cardHTML(r) {
  const color = FN_COLOR[r.fn] || "#8b93a3";
  return `<a class="card" style="--c:${color}" href="${postURL(r.id)}" target="_blank" rel="noopener noreferrer">
    <div class="top">
      <span class="co"><i></i>${esc(r.company)}</span>
      <span class="when">${r.when}</span>
    </div>
    <h3>${esc(r.title)}</h3>
    <div class="tags">
      <span class="tag fn">${esc(r.fn)}</span>
      <span class="tag lv">${esc(r.lv)}</span>
    </div>
  </a>`;
}

function currentList() {
  const q = state.q.trim().toLowerCase();
  let list = ROWS.filter((r) => {
    if (q && !(r.title + " " + r.company).toLowerCase().includes(q)) return false;
    if (state.co && r.company !== state.co) return false;
    if (state.fns.size && !state.fns.has(r.fn)) return false;
    if (state.lvs.size && !state.lvs.has(r.lv)) return false;
    if (state.days.size && !state.days.has(r.day)) return false;
    return true;
  });
  const s = state.sort;
  list = list.slice().sort((a, b) => {
    if (s === "old") return a.ts - b.ts;
    if (s === "co") return a.company.localeCompare(b.company) || b.ts - a.ts;
    if (s === "ti") return a.title.localeCompare(b.title);
    return b.ts - a.ts;
  });
  return list;
}

function render() {
  const list = currentList();
  $("#grid").innerHTML = list.map(cardHTML).join("");
  $("#empty").hidden = list.length > 0;
  $("#count").innerHTML = `<b>${list.length}</b> of ${ROWS.length} roles` +
    (state.co ? ` · ${esc(state.co)}` : "") +
    (state.fns.size ? ` · ${[...state.fns].map(esc).join(", ")}` : "") +
    (state.lvs.size ? ` · ${[...state.lvs].map(esc).join(", ")}` : "");

  document.querySelectorAll("[data-fn]").forEach((el) => el.setAttribute("aria-pressed", state.fns.has(el.dataset.fn)));
  document.querySelectorAll("[data-lv]").forEach((el) => el.setAttribute("aria-pressed", state.lvs.has(el.dataset.lv)));
  document.querySelectorAll("[data-day]").forEach((el) => el.setAttribute("aria-pressed", state.days.has(el.dataset.day)));
  $("#company").value = state.co;
  $("#sort").value = state.sort;
  $("#q").value = state.q;

  syncHash();
}

function syncHash() {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.co) p.set("co", state.co);
  if (state.fns.size) p.set("fn", [...state.fns].join(","));
  if (state.lvs.size) p.set("lv", [...state.lvs].join(","));
  if (state.days.size) p.set("day", [...state.days].join(","));
  if (state.sort !== "new") p.set("sort", state.sort);
  const hash = p.toString();
  history.replaceState(null, "", hash ? "#" + hash : location.pathname + location.search);
}

function readHash() {
  const p = new URLSearchParams(location.hash.replace(/^#/, ""));
  state.q = p.get("q") || "";
  state.co = p.get("co") || "";
  state.fns = new Set((p.get("fn") || "").split(",").filter(Boolean));
  state.lvs = new Set((p.get("lv") || "").split(",").filter(Boolean));
  state.days = new Set((p.get("day") || "").split(",").filter(Boolean));
  state.sort = p.get("sort") || "new";
}

function reset() {
  state.q = "";
  state.co = "";
  state.fns.clear();
  state.lvs.clear();
  state.days.clear();
  state.sort = "new";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------------- events ---------------- */

$("#q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
$("#company").addEventListener("change", (e) => { state.co = e.target.value; render(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
$("#reset").addEventListener("click", reset);
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-reset]")) return reset();
  const fn = e.target.closest("[data-fn]");
  if (fn) { toggle(state.fns, fn.dataset.fn); return render(); }
  const lv = e.target.closest("[data-lv]");
  if (lv) { toggle(state.lvs, lv.dataset.lv); return render(); }
  const day = e.target.closest("[data-day]");
  if (day) { toggle(state.days, day.dataset.day); return render(); }
  const co = e.target.closest("[data-co]");
  if (co) { state.co = state.co === co.dataset.co ? "" : co.dataset.co; return render(); }
  const fb = e.target.closest("[data-fnbar]");
  if (fb) { toggle(state.fns, fb.dataset.fnbar); return render(); }
});

function toggle(set, v) { set.has(v) ? set.delete(v) : set.add(v); }

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") {
    e.preventDefault();
    $("#q").focus();
  }
  if (e.key === "Escape" && document.activeElement === $("#q")) {
    $("#q").value = "";
    state.q = "";
    $("#q").blur();
    render();
  }
});

window.addEventListener("hashchange", () => { readHash(); render(); });

/* ---------------- boot ---------------- */

readHash();
renderHeader();
renderChips();
renderCompanySelect();
renderSidebars();
render();
