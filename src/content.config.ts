import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

function removeDupsAndLowerCase(array: string[]) {
	if (!array.length) return array;
	const lowercaseItems = array.map((str) => str.toLowerCase());
	const distinctItems = new Set(lowercaseItems);
	return Array.from(distinctItems);
}

const PublicationEditable = z.object({
	author: z.array(z.string()),
	title: z.string(),
	booktitle: z.string(),
	time: z.string().optional(),
	doi: z.string().optional(),
	paper: z.string().optional(),
	code: z.string().optional(),
	huggingface: z.string().optional(),
	site: z.string().optional(),

	venueIcon: z.string().optional(),
	venueColor: z.string().optional(),
	venueRank: z.string().optional(),
	venueLogo: z.string().optional(),
	abstract: z.string().optional(),
	selected: z.boolean().optional().default(false),
	semantic_scholar_id: z.string().optional(),
	citation: z.string().optional(),
});

const NewsItem = z.object({
	date: z.string(),
	html: z.string().optional(),
	text: z.string().optional(),
	href: z.string().optional(),
	label: z.string().optional(),
});

const SelectedBuild = z.object({
	name: z.string(),
	description: z.string(),
	tags: z.array(z.string()).optional(),
	time: z.string().optional(),
	repo: z.string().optional(),
	site: z.string().optional(),
	paper: z.string().optional(),
	orgLogos: z
		.array(z.string())
		.optional()
		.transform((arr) => (arr ? removeDupsAndLowerCase(arr) : arr)),
});

const AckPerson = z.object({
	name: z.string(),
	href: z.string(),
});

const Acknowledgements = z.object({
	title: z.string(),
	introLines: z.array(z.string()).optional(),
	mentors: z.array(AckPerson).optional(),
	peersIntro: z.string().optional(),
	peers: z.array(AckPerson).optional(),
	outro: z.string().optional(),
});

const AcademicService = z.object({
	role: z.string(),
	venue: z.string(),
	shortName: z.string().optional(),
	venueLink: z.string().optional(),
	year: z.string(),
});

const HonorItem = z.object({
	title: z.string(),
	issuer: z.string(),
	date: z.string(),
});

const home = defineCollection({
	loader: glob({ pattern: "index.yaml", base: "./src/content/home" }),
	schema: z.object({
		publicationsEditable: z.array(PublicationEditable).default([]),
		newsItems: z.array(NewsItem).default([]),
		selectedBuilds: z.array(SelectedBuild).default([]),
		experienceMeta: z
			.record(z.string(), z.object({ name: z.string(), link: z.string() }))
			.optional()
			.default({}),
		homeIntroHtml: z.string().optional(),
		callouts: z.array(z.object({ label: z.string(), html: z.string().trim() })).default([]),
		acknowledgements: Acknowledgements.optional(),
		personalPhilosophyHtml: z.string().optional(),
		academicServices: z.array(AcademicService).optional().default([]),
		honors: z.array(HonorItem).optional().default([]),
	}),
});

export const collections = { home };
