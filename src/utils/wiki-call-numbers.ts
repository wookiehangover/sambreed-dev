import type { CollectionEntry } from "astro:content";
import type { IconName } from "~/components/Icon.astro";

export type WikiEntry = CollectionEntry<"wiki">;
export type WikiSectionType = WikiEntry["data"]["type"] | "experiment";

export interface WikiIndexItem {
	id: string;
	href: string;
	title: string;
	description?: string;
	type: WikiSectionType;
	createdAt: Date;
	updatedAt?: Date;
	reload?: boolean;
}

export interface WikiSectionMeta {
	type: WikiSectionType;
	index: number;
	code: string;
	icon: IconName;
	title: string;
	description: string;
}

export interface WikiCallNumber {
	prefix: string;
	number: string;
	full: string;
	sortKey: number;
}

export const WIKI_SECTIONS: WikiSectionMeta[] = [
	{
		type: "note",
		index: 0,
		code: "0x00",
		icon: "note",
		title: "Notes",
		description:
			"Notes are where wiki entries start. They are as simple as a few lines of text and a title. They might be expanded into a full article later, or just be left small.",
	},
	{
		type: "essay",
		index: 1,
		code: "0x01",
		icon: "essay",
		title: "Essays",
		description:
			"Once a note has gone through a couple of drafts, it might be expanded into an essay. Consider these the ideas that I have spent significant time thinking about.",
	},
	{
		type: "list",
		index: 2,
		code: "0x02",
		icon: "list",
		title: "Lists",
		description:
			"Text without hierarchy is just a blob. Lists are wiki entries that capture a collection of ideas, and their relationships to each other.",
	},
	{
		type: "quote",
		index: 3,
		code: "0x03",
		icon: "quote",
		title: "Quotes",
		description:
			"Sometimes, someone else has said it better than you ever could. Quotes are wiki entries that capture those ideas.",
	},
	{
		type: "book",
		index: 4,
		code: "0x04",
		icon: "book",
		title: "Books",
		description:
			"Some people have a dedicated page for /books, but having a little wiki, I figured I'd just put them here.",
	},
	{
		type: "experiment",
		index: 5,
		code: "0x05",
		icon: "skills",
		title: "Experiments",
		description:
			"Interactive demos, shaders, and CSS sketches. Small playgrounds for trying out ideas directly in the browser.",
	},
];

export const WIKI_SECTION_BY_TYPE = new Map<WikiSectionType, WikiSectionMeta>(
	WIKI_SECTIONS.map((section) => [section.type, section]),
);

export const WIKI_EXPERIMENTS: WikiIndexItem[] = [
	{
		id: "experiments/subgrid",
		href: "/experiments/subgrid",
		title: "CSS Subgrid",
		description: "Main blog layout rebuilt using CSS Subgrid and full-bleed spans",
		type: "experiment",
		createdAt: new Date("2023-11-25"),
		reload: true,
	},
	{
		id: "experiments/icons",
		href: "/experiments/icons",
		title: "Icon Sprite Gallery",
		description: "Display of all available icons from the icon sprite",
		type: "experiment",
		createdAt: new Date("2025-09-28"),
		reload: true,
	},
	{
		id: "experiments/scroll-layout",
		href: "/experiments/scroll-layout",
		title: "Scroll Sandwich Layout",
		description: "CSS Grid fixed header and footer demo with scroll fog",
		type: "experiment",
		createdAt: new Date("2025-11-26"),
		reload: true,
	},
	{
		id: "experiments/bob",
		href: "/bob",
		title: "Sam’s Place",
		description: "An interactive 3D living room inspired by Microsoft Bob",
		type: "experiment",
		createdAt: new Date("2026-09-05"),
		reload: true,
	},
	{
		id: "experiments/water",
		href: "/water",
		title: "Water",
		description: "A quiet ocean, a silver reflection, and a hazy sky",
		type: "experiment",
		createdAt: new Date("2026-09-06"),
		reload: true,
	},
	{
		id: "experiments/chromatic-fabric",
		href: "/chromatic-fabric",
		title: "Chromatic Fabric",
		description: "A hanging sheet of chromatic threads to ripple, bunch, and throw",
		type: "experiment",
		createdAt: new Date("2026-10-16"),
		reload: true,
	},
];

export function toWikiIndexItem(entry: WikiEntry): WikiIndexItem {
	return {
		id: entry.id,
		href: `/wiki/${entry.id}`,
		title: entry.data.title,
		description: entry.data.description,
		type: entry.data.type,
		createdAt: entry.data.createdAt,
		updatedAt: entry.data.updatedAt,
	};
}

export function getAllWikiItems(entries: WikiEntry[]): WikiIndexItem[] {
	return [...entries.map(toWikiIndexItem), ...WIKI_EXPERIMENTS];
}

function compareItemsForCallNumber(a: WikiIndexItem, b: WikiIndexItem): number {
	const timeDiff = new Date(a.createdAt).valueOf() - new Date(b.createdAt).valueOf();
	if (timeDiff !== 0) return timeDiff;
	return a.id.localeCompare(b.id);
}

export function getWikiCallNumbers(allEntries: WikiEntry[]): Map<string, WikiCallNumber> {
	const callNumbers = new Map<string, WikiCallNumber>();
	const allItems = getAllWikiItems(allEntries);

	for (const section of WIKI_SECTIONS) {
		const sectionItems = allItems
			.filter((item) => item.type === section.type)
			.sort(compareItemsForCallNumber);

		sectionItems.forEach((item, index) => {
			const number = String(index + 1).padStart(3, "0");
			callNumbers.set(item.id, {
				prefix: section.code,
				number,
				full: `${section.code}${number}`,
				sortKey: section.index * 1000 + (index + 1),
			});
		});
	}

	return callNumbers;
}

export function getEntryTimestamp(item: Pick<WikiIndexItem, "createdAt" | "updatedAt">): number {
	return new Date(item.updatedAt || item.createdAt).valueOf();
}
