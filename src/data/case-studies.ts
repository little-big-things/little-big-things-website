// Case studies, in the order the homepage shows them. Each one renders at
// /work/<slug> from src/pages/work/[slug].astro.
//
// Publishing: a case study stays `draft: true` until the client has signed
// off on the copy, the use of their name and marks, and any figures. Drafts
// build in `pnpm dev` and on Cloudflare's branch previews (public URLs, so
// anyone with the link can see them; the pages are noindexed). Production
// builds from `main`, and `pnpm deploy`, skip their pages and keep their
// homepage card on "Coming soon" in every build, so a deploy can't publish one by accident.
// `checks` lists what's still open before sign-off. It's for reviewers
// reading this file and never renders anywhere.
//
// Review: Helen (narrative and layout), Christina (attribution and claims),
// Chelsea (confirms sign-off before publication).

/** Something placed after a section's text. Mock-up placeholders for now. */
export type CaseFigure =
	| { kind: "image"; caption: string } // grey box: describes the image to make
	| { kind: "stat"; value: string; label: string }
	| { kind: "quote" }; // grey box: a client quote to ask for at sign-off

export type CaseResult = { value: string; label: string };

export type CaseSection = {
	/** Small label above the heading: the same four on every case study. */
	label: string;
	/** The heading itself, written for this story. */
	heading: string;
	paragraphs: string[];
	after?: CaseFigure[];
};

/** "[to confirm]" marks a fact we don't have yet. */
export type CaseFact = { label: string; value: string };

export type CaseStudy = {
	slug: string;
	client: string;
	/** How the client is described when it can't be named. Sentence case. */
	anonName: string;
	/** Publish without the client's name or logo: the page, card, URL and
	 *  share text use `anonName`, and mentions in the copy read "the client".
	 *  Keep the real name out of the source as well (`client`, the copy,
	 *  `checks`, the logo map): the repo is public. */
	anonymous?: boolean;
	/** One line under the client name: what the work was. */
	title: string;
	facts: CaseFact[];
	/** What the large image under the header should show. */
	hero: string;
	/** The headline outcome, in the full-width band under the hero image.
	 *  A value in [brackets] is a placeholder still to be agreed. */
	result: CaseResult;
	/** Meta description and share text. */
	summary: string;
	sections: CaseSection[];
	draft: boolean;
	checks: string[];
};

export const caseStudies: CaseStudy[] = [
	{
		slug: "molecular-you",
		client: "Molecular You",
		anonName: "A precision health company",
		title: "From engineering requests to a governed analytics foundation",
		summary:
			"Little Big Things built Molecular You a dedicated analytics platform on Snowflake, dbt and AWS, with masking and access controls for sensitive health data.",
		facts: [
			{ label: "Client", value: "Molecular You" },
			{ label: "Services", value: "Data platform, analytics engineering, data governance" },
			{ label: "Stack", value: "Snowflake, dbt, AWS, Streamlit" },
		],
		hero: "Photo of the client’s team at work, or an abstract image of health data",
		result: { value: "[Figure]", label: "[An outcome the client can substantiate]" },
		sections: [
			{
				label: "The problem",
				heading: "Every analysis went through an engineer",
				paragraphs: [
					"The data science team needed to analyze sensitive health data. The original assessment described a workflow that relied on queries against individual application databases and on engineering to produce queries or reports. Each request took an engineer’s time, which made routine analysis costly and harder to repeat. It also meant deciding how to handle sensitive fields all over again with every request.",
				],
			},
			{
				label: "What we delivered",
				heading: "A dedicated analytics platform with the controls built in",
				paragraphs: [
					"Little Big Things built a data platform with Snowflake, dbt and AWS. Snowflake provided a dedicated analytics environment rather than using operational applications as reporting databases. dbt gave the team a place to define and maintain transformations as code, and the build included automated deployment practices, masking and access controls for sensitive data. The design goal was to give a small team a platform it could run without introducing more custom infrastructure than it could support.",
				],
				after: [
					{ kind: "image", caption: "Diagram: application databases → Snowflake → dbt governed models (with masking) → Streamlit apps" },
				],
			},
			{
				label: "A decision that made a difference",
				heading: "Governed models instead of access to source systems",
				paragraphs: [
					"Little Big Things gave people access to the analytic data they needed through governed models rather than granting access to source systems. That separated two questions: what data should be available for analysis, and which fields each person should be allowed to see. It also gave the team a place to improve definitions and controls without changing the underlying applications for each report.",
				],
				after: [
					{ kind: "quote" },
				],
			},
			{
				label: "What changed",
				heading: "Apps for common questions, with an AI agent next",
				paragraphs: [
					"Molecular You gained a dedicated, controlled analytics environment. By October 2026, the client was using Streamlit apps for common business questions.",
					"For the next phase, we proposed an AI agent that would answer those same business questions, held to the standard the apps had already set. Before it replaced any app, the team would inventory the questions, definitions and data sources it needed to match, start with a small set of real business questions, agree on what each metric meant, and benchmark the agent’s answers against known results.",
				],
				after: [
					{ kind: "image", caption: "Screenshot of a Streamlit app, with client permission and data blurred" },
				],
			},
		],
		draft: true,
		checks: [
			"Publication gate: keep this draft internal. Written permission to use the company name, marks or final copy hasn’t been verified. Confirm who can give that permission before seeking sign-off.",
			"Confirm which report or app the warehouse made possible, who built and used it, and one outcome the client can substantiate.",
			"Confirm that Little Big Things proposed the AI agent (Christina asked who proposed it) and that the next phase is still planned.",
			"Verify the credit line with the client team, including Windy’s role.",
			"Don’t claim compliance certification, a quantified time saving, or production AI adoption without evidence.",
		],
	},
	{
		slug: "joopiter",
		client: "JOOPITER",
		anonName: "An auction and resale platform",
		title: "One customer journey across auctions, marketplace and merchandise",
		summary:
			"Little Big Things mapped how JOOPITER’s customers moved between auctions, marketplace and merchandise, and delivered a phased data strategy built on a common customer and product model.",
		facts: [
			{ label: "Client", value: "JOOPITER" },
			{ label: "Services", value: "Data strategy, funnel analysis" },
			{ label: "Stack", value: "BigQuery, GA4" },
		],
		hero: "The client’s site across auctions, marketplace and merchandise",
		result: { value: "within 2%", label: "BigQuery add-to-cart count against GA4, October 2025, after the rewrite" },
		sections: [
			{
				label: "The problem",
				heading: "Three parts of the business, three partial stories",
				paragraphs: [
					"JOOPITER ran three distinct parts of the business on one site: auctions, a marketplace and merchandise. A shopper could discover an auction lot, come back to bid days later, then buy merchandise in a separate visit. Before this project, JOOPITER’s systems captured each of those moments separately. Auction listings and bids, checkout and orders, and website behavior each told part of the story. The team couldn’t easily tell how customers moved between the three, and two reports on the same conversion funnel returned different numbers.",
				],
			},
			{
				label: "What we delivered",
				heading: "A common customer model under all three",
				paragraphs: [
					"Little Big Things mapped the handoffs from lot creation and bidding through checkout, then delivered a phased data strategy. Rather than forcing all three parts of the business to adopt the same operating workflow, the strategy proposed a common customer and product model underneath them. It put reliable ingestion and shared definitions first, before asking a reporting tool to paper over missing connections. That gave auctions, marketplace and merchandise a path toward one customer view while preserving the differences between a bidder, a winning bid and a completed purchase.",
				],
				after: [
					{ kind: "image", caption: "Diagram: lot creation → bidding → checkout, joined by one customer and product model" },
				],
			},
			{
				label: "A decision that made a difference",
				heading: "Counting customers across visits, not within one",
				paragraphs: [
					"The funnel query counted events within a single visit. That made it a poor fit for customers who discovered, considered and bought on different days. We rewrote the BigQuery analysis around the customer and the order of their events across visits.",
					"We also recommended keeping GA4 as the reference for executive funnel reporting and using BigQuery for questions GA4 alone couldn’t answer, such as joining web behavior to auctions, orders or inventory.",
				],
				after: [
					{ kind: "image", caption: "Diagram: one customer’s three visits, counted per visit (before) and per customer (after)" },
					{ kind: "quote" },
				],
			},
			{
				label: "What changed",
				heading: "Two reports that finally agreed",
				paragraphs: [
					"We found the discrepancy by putting the two funnel reports side by side, step by step. At add-to-cart, the session-based BigQuery count was about 65% below the count shown in GA4, and the gap traced back to the single-visit query.",
					"We reported the cause to JOOPITER with the revised, cross-visit query. Their analyst reproduced the approach and confirmed closer alignment: in the October 1–31, 2025 comparison, the revised add-to-cart count was within 2% of GA4’s.",
					"That was a reconciliation of one reporting step, not a conversion gain or a claim that the platform overhaul shipped.",
				],
			},
		],
		draft: true,
		checks: [
			"The discovery story in “What changed” (comparing the two reports step by step, then reporting the cause with the revised query) is pieced together from the brief. Confirm with Tim that it happened that way.",
			"Christina wants the story to end with JOOPITER changing its counts. The brief only says their analyst reproduced the approach and confirmed closer alignment. Confirm whether JOOPITER switched to the revised counts before saying so.",
			"Keep all counts and percentages internal until client sign-off. That includes the 2% and 65% in “What changed”.",
			"The counting methods differ: don’t describe the original session-based count as people.",
			"The gap widened further down the funnel, at begin checkout, so don’t claim whole-funnel accuracy improved.",
			"The saved GA4 settings and the exact reason for the match are unconfirmed.",
		],
	},
	{
		// Anonymised, so the slug doesn't name the client either.
		slug: "estate-planning-platform",
		// Anonymous, so the real name stays out of this file too: the repo is public.
		client: "An estate planning platform",
		anonymous: true,
		anonName: "An estate planning platform",
		title: "A plan for the data team, not just the data stack",
		summary:
			"Over three months of consulting, Little Big Things gave the client a gap analysis, a proposed data team structure and a technical roadmap.",
		facts: [
			{ label: "Client", value: "An estate planning platform" },
			{ label: "Services", value: "Data strategy, team design, technical roadmap" },
		],
		hero: "Photo or illustration for estate planning and data",
		result: { value: "[Figure]", label: "[A roadmap decision the client acted on, or its result]" },
		sections: [
			{
				label: "The problem",
				heading: "What to own before what to buy",
				paragraphs: [
					"As estate planning software, the client had to make information useful to the people building and running the product without treating sensitive information as fair game for every report. The immediate question wasn’t which platform to buy. It was what the team needed to own, which gaps it should address first, and how the technology should support those decisions.",
				],
			},
			{
				label: "What we delivered",
				heading: "A gap analysis, a team structure and a roadmap",
				paragraphs: [
					"Over three months of consulting, Little Big Things produced a gap analysis, a proposed team structure and a technical roadmap. The gap analysis gave leadership a way to distinguish team and ownership gaps from problems that needed engineering. The team proposal addressed who would own the work. The roadmap turned those choices into a sequence the team could act on.",
					"The underlying strategy work considered separately what to do about governance, data quality, visibility into failures, and access before expanding to more ambitious analytics.",
				],
				after: [
					{ kind: "image", caption: "Diagram: gap analysis → team structure → roadmap, as one sequence" },
				],
			},
			{
				label: "A decision that made a difference",
				heading: "Planning the team alongside the platform",
				paragraphs: [
					"Little Big Things assessed the team’s ability to run and govern its data platform before prescribing a bigger one. A new warehouse would have changed where the data sat; it wouldn’t have decided who owned a dataset, how the team would know it was wrong, or who was allowed to use it. Putting the team design alongside the technical roadmap made those questions part of the plan rather than work to discover after buying tools.",
				],
				after: [
					{ kind: "quote" },
				],
			},
			{
				label: "What changed",
				heading: "A plan the team could act on",
				paragraphs: [
					"The client received a strategy it could use to decide what to build and how to organize the team.",
				],
			},
		],
		draft: true,
		checks: [
			"Christina: if the strategy was put into practice after the engagement, add its numbers to “What changed”. That conflicts with the brief’s rule against borrowing results from the client’s later platform work (below). Tim and Christina to decide which numbers, if any, can be used.",
			"Confirm the credit line.",
			"Confirm one specific roadmap decision the client acted on.",
			"Don’t borrow results from the client’s later platform work.",
		],
	},
];

/** The client's name as this case study shows it. */
export const clientName = (study: CaseStudy) => (study.anonymous ? study.anonName : study.client);

/** The client's name mid-sentence: "an estate planning platform" when anonymous. */
export const clientNameInline = (study: CaseStudy) =>
	study.anonymous ? study.anonName.replace(/^An? /, (m) => m.toLowerCase()) : study.client;

/** Copy with each mention of an anonymous client replaced by "the client"
 *  ("The client" at the start of a sentence). Named clients pass through. */
export const clientText = (study: CaseStudy, text: string) =>
	study.anonymous
		? text.split(study.client).reduce((out, part) => out + (/(^|[.:?!]\s)$/.test(out) ? "The client" : "the client") + part)
		: text;

/** Case studies with a page in this build: every one in dev, only signed-off ones in production. */
// Cloudflare Workers Builds sets WORKERS_CI_BRANCH to the branch it is
// building; anything but `main` is a branch preview.
const ciBranch = process.env.WORKERS_CI_BRANCH;
const showDrafts = import.meta.env.DEV || (!!ciBranch && ciBranch !== "main");
export const liveCaseStudies = caseStudies.filter((c) => showDrafts || !c.draft);
