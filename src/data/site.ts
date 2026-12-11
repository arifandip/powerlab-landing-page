// Content used across pages. Metrics and case-study figures are copied as published on the
// live powerlab.id site (December 2026). Do not change them without a source.

export interface Metric {
	value: string;
	label: string;
}

export const METRICS: Metric[] = [
	{ value: "27", label: "projects delivered" },
	{ value: "$300K+", label: "in cost savings" },
	{ value: "16K+", label: "hours saved" },
];

export const INDUSTRIES = ["Oil & gas", "Manufacturing", "Logistics", "Finance & tax", "Facilities"];

export interface CaseStudy {
	slug: string;
	title: string;
	summary: string;
	duration: string;
	result: string;
	tools: string[];
	track: "power-platform";
}

export const CASE_STUDIES: CaseStudy[] = [
	{
		slug: "invoice-coretax",
		title: "Invoice processing & CoreTax",
		summary: "Invoices are uploaded, read and prepared for CoreTax without retyping.",
		duration: "1 month",
		result: "Upload time cut from hours to seconds",
		tools: ["Power Apps", "Dataverse", "Power Automate", "AI Builder"],
		track: "power-platform",
	},
	{
		slug: "inventory-management",
		title: "Inventory management",
		summary: "Multilayer approvals and lower stock holding value across sites.",
		duration: "4 months",
		result: "US$86,370 saved and 5,035 hours of non-productive time recovered",
		tools: ["Power Apps", "Dataverse", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "rpa-invoice-validation",
		title: "RPA for invoice validation",
		summary: "Automated validation that feeds straight into reporting.",
		duration: "3 months",
		result: "96% productivity boost",
		tools: ["Power Apps", "Power Automate Desktop", "Dataverse", "AI Builder"],
		track: "power-platform",
	},
	{
		slug: "equipment-checklist",
		title: "Equipment checklist app",
		summary: "Paper readiness checklists replaced by an app with PDF export.",
		duration: "1 month",
		result: "76% productivity boost",
		tools: ["Power Apps", "Dataverse", "Power Automate"],
		track: "power-platform",
	},
	{
		slug: "employee-timesheet",
		title: "Employee timesheet app",
		summary: "Operator timesheets with reminders and payroll-ready records.",
		duration: "5 months",
		result: "Real-time operator tracking dashboard",
		tools: ["Power Apps", "Dataverse", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "document-license-tracker",
		title: "Document & license tracker",
		summary: "One SharePoint library for licences and documents, with expiry reminders.",
		duration: "2 months",
		result: "150 expiry alerts running automatically",
		tools: ["Power Apps", "SharePoint", "Power Automate", "Power BI"],
		track: "power-platform",
	},
	{
		slug: "material-catalog",
		title: "Material catalog & brochures",
		summary: "A shared catalog with one-click brochure generation.",
		duration: "1 month",
		result: "5 to 10 hours saved per user each week",
		tools: ["Power Apps", "SharePoint", "Power Automate"],
		track: "power-platform",
	},
	{
		slug: "visitor-management",
		title: "Visitor management",
		summary: "Visitor sign-in with live visibility for the facility team.",
		duration: "1 week",
		result: "Faster validation during emergencies",
		tools: ["Power Apps", "Microsoft Forms", "Power Automate Desktop", "SharePoint"],
		track: "power-platform",
	},
];

export interface Offer {
	title: string;
	outcome: string;
	points: string[];
}

export const POWER_PLATFORM_OFFERS: Offer[] = [
	{
		title: "Business apps",
		outcome: "Replace paper forms and spreadsheets with apps your team actually uses.",
		points: ["Canvas and model-driven Power Apps", "Checklists, inspections, approvals", "Works on phone, tablet and desktop"],
	},
	{
		title: "Process automation",
		outcome: "Take approval chains and copy-paste work out of people's day.",
		points: ["Power Automate cloud flows", "Power Automate Desktop (RPA) for legacy systems", "Reminders, escalations and audit trail"],
	},
	{
		title: "Reporting",
		outcome: "Dashboards built around the decisions managers need to make.",
		points: ["Power BI reports and data models", "Live data from Dataverse, SharePoint and ERP exports", "Row-level security"],
	},
	{
		title: "Document AI",
		outcome: "Read invoices, forms and IDs automatically instead of retyping them.",
		points: ["AI Builder document processing", "Validation rules before data lands", "Human review only for exceptions"],
	},
	{
		title: "Data platform",
		outcome: "One structured home for your data instead of scattered files.",
		points: ["Dataverse and SharePoint design", "Security roles and environments", "Solutions and ALM for safe releases"],
	},
	{
		title: "Advisory & handover",
		outcome: "Systems your own team can run and extend after we leave.",
		points: ["Architecture and licensing review", "Documentation and admin training", "Post-launch maintenance window"],
	},
];

export const FULL_STACK_OFFERS: Offer[] = [
	{
		title: "Custom web apps & portals",
		outcome: "Customer, vendor and partner portals for users outside your Microsoft 365 tenant.",
		points: ["TypeScript front ends and APIs", "Role-based access and audit logs", "Integrates with Dataverse, SharePoint and your ERP"],
	},
	{
		title: "SaaS platforms & MVPs",
		outcome: "Turn an internal tool or idea into a product you can sell.",
		points: ["Multi-tenant data model", "Sign-up, billing hooks and admin console", "Built to grow without a rewrite"],
	},
	{
		title: "OCR & automation pipelines",
		outcome: "High-volume document processing that runs without a per-user licence.",
		points: ["Upload, extract, validate, export", "Azure AI or edge-based processing", "Queues and retries for reliability"],
	},
	{
		title: "Edge-hosted systems",
		outcome: "Fast, low-cost sites and APIs served close to your users.",
		points: ["Cloudflare Workers, D1, R2 and KV", "Usage-based running cost", "Global by default"],
	},
];

export interface PlatformChoice {
	name: string;
	bestFor: string;
	signals: string[];
	tradeOff: string;
}

export const PLATFORM_GUIDE: PlatformChoice[] = [
	{
		name: "Microsoft Power Platform",
		bestFor: "Internal processes for teams already on Microsoft 365.",
		signals: ["Users already have Microsoft 365 licences", "Approvals, forms, checklists, reporting", "You want it live in weeks, not months"],
		tradeOff: "Per-user licensing gets expensive for large or external user bases.",
	},
	{
		name: "Azure",
		bestFor: "Enterprise systems with heavy integration and strict security needs.",
		signals: ["Single sign-on with Microsoft Entra ID", "Integration with SAP, ERP or legacy databases", "Background jobs and high-volume processing"],
		tradeOff: "More engineering and cloud operations than a low-code build.",
	},
	{
		name: "Cloudflare",
		bestFor: "Public-facing apps, portals and APIs that must be fast and cheap to run.",
		signals: ["External users or customers", "Traffic that spikes or grows fast", "Tight running-cost budget"],
		tradeOff: "Less suited to deep Microsoft 365 data access without an integration layer.",
	},
];

export interface ProcessStep {
	title: string;
	text: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
	{
		title: "Map the process",
		text: "We sit with the people doing the work and map how it runs today, so the build solves the real bottleneck.",
	},
	{
		title: "Pick the right platform",
		text: "Power Platform, Azure or Cloudflare, chosen on licensing, users, security and running cost, not on habit.",
	},
	{
		title: "Build on real data",
		text: "Working software against your real data, with weekly checkpoints so you see progress and can steer early.",
	},
	{
		title: "Hand over properly",
		text: "Documentation, admin training and a post-launch maintenance window, so your team owns what we built.",
	},
];

export interface Engagement {
	name: string;
	forWho: string;
	includes: string[];
	// REVIEW: set a price string such as "From IDR 15 million". While null, the page shows PRICE_FALLBACK.
	price: string | null;
	featured?: boolean;
}

export const PRICE_FALLBACK = "Quoted per scope";

export const ENGAGEMENTS: Engagement[] = [
	{
		name: "Discovery sprint",
		forWho: "You know something is broken but not yet what to build.",
		includes: [
			"As-is process map with your team",
			"Platform recommendation with licensing and running-cost view",
			"To-be design and clickable prototype",
			"Fixed quote for the build",
		],
		price: null,
	},
	{
		name: "Fixed-scope build",
		forWho: "You have a defined process or product to build and launch.",
		includes: [
			"Agreed scope, timeline and acceptance criteria",
			"Weekly demos on real data",
			"Deployment to your tenant or cloud account",
			"Documentation, admin training and maintenance window",
		],
		price: null,
		featured: true,
	},
	{
		name: "Managed support",
		forWho: "Your apps are live and you need someone to keep improving them.",
		includes: [
			"Monitoring, fixes and small enhancements",
			"Licence and platform updates handled for you",
			"Monthly check-in on what to improve next",
			"Priority access for new requests",
		],
		price: null,
	},
];

export interface Faq {
	q: string;
	a: string;
}

export const FAQS: Faq[] = [
	{
		q: "Should we use Power Platform or a custom build?",
		a: "It depends on who uses the system, how many users there are and what they already have licences for. Internal teams on Microsoft 365 usually get the fastest result from Power Platform. External users, large user counts or product ideas usually fit a custom build on Azure or Cloudflare better. We recommend one during discovery and explain the cost of each.",
	},
	{
		q: "Can you work with our existing Microsoft 365 tenant and data?",
		a: "Yes. Power Platform work is built inside your tenant, and custom builds can read and write Dataverse, SharePoint and other Microsoft data through secure integrations.",
	},
	{
		q: "What happens after launch?",
		a: "Every build ends with documentation, admin training and a post-launch maintenance window. If you want ongoing improvements after that, managed support covers it.",
	},
	{
		q: "Which industries do you work with?",
		a: "Mostly operations, logistics, oil and gas, manufacturing, facilities and finance teams. The common thread is a process still running on paper, spreadsheets or email.",
	},
];

/**
 * Featured enterprise engagement, shown on /work.
 * Public copy stays anonymous: no client name, logo, people's names, prices or quote numbers.
 * The client's name belongs only in the gated roster (see README, "Client roster").
 */
export interface FeaturedEngagement {
	label: string;
	title: string;
	period: string;
	summary: string;
	apps: { name: string; detail: string }[];
	alsoDelivered: string;
	tools: string[];
}

export const FEATURED_ENGAGEMENT: FeaturedEngagement = {
	label: "Enterprise client, Indonesia (name under NDA)",
	title: "Eight business applications in about seven months",
	period: "From December 2025",
	summary:
		"A programme of internal business applications built with Power Apps (canvas), SharePoint and Power Automate, covering HR, business travel, employee administration, procurement and corporate governance.",
	apps: [
		{ name: "Business travel", detail: "Requests with structured, multi-level approvals." },
		{ name: "Leave management", detail: "Leave submission and approval workflows." },
		{
			name: "Code of conduct",
			detail: "Integrity pact and conflict-of-interest declarations and testing, with user acceptance testing run with Legal and HR.",
		},
		{ name: "Direct purchase procurement", detail: "An app for direct purchase requests." },
		{ name: "Visitor management", detail: "Built with Power Apps, SharePoint, Microsoft Forms, Power Automate and Power BI." },
		{
			name: "Document numbering and management",
			detail:
				"Automatic numbering by document type and year, a request, circulation and publish workflow, and a Power BI dashboard, with follow-on change requests.",
		},
	],
	alsoDelivered: "Architecture review board documents and solution designs for the programme.",
	tools: ["Power Apps (canvas)", "SharePoint", "Power Automate", "Microsoft Forms", "Power BI"],
};
