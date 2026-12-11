import type { CollectionEntry } from "astro:content";

export type WikiEntry = CollectionEntry<"wiki">;
export type WikiSectionType = WikiEntry["data"]["type"];

export interface WikiSectionMeta {
	type: WikiSectionType;
	code: string;
	base: number;
	title: string;
	description: string;
}

export const WIKI_SECTIONS: WikiSectionMeta[] = [
	{
		type: "note",
		code: "0000",
		base: 0x0000,
		title: "Notes",
		description:
			"Notes are where wiki entries start. They are as simple as a few lines of text and a title. They might be expanded into a full article later, or just be left small.",
	},
	{
		type: "essay",
		code: "1000",
		base: 0x1000,
		title: "Essays",
		description:
			"Once a note has gone through a couple of drafts, it might be expanded into an essay. Consider these the ideas that I have spent significant time thinking about.",
	},
	{
		type: "list",
		code: "2000",
		base: 0x2000,
		title: "Lists",
		description:
			"Text without hierarchy is just a blob. Lists are wiki entries that capture a collection of ideas, and their relationships to each other.",
	},
	{
		type: "quote",
		code: "3000",
		base: 0x3000,
		title: "Quotes",
		description:
			"Sometimes, someone else has said it better than you ever could. Quotes are wiki entries that capture those ideas.",
	},
	{
		type: "book",
		code: "4000",
		base: 0x4000,
		title: "Books",
		description:
			"Some people have a dedicated page for /books, but having a little wiki, I figured I'd just put them here.",
	},
];

export const WIKI_SECTION_BY_TYPE = new Map<WikiSectionType, WikiSectionMeta>(
	WIKI_SECTIONS.map((section) => [section.type, section]),
);

function compareEntriesForCallNumber(a: WikiEntry, b: WikiEntry): number {
	const timeDiff = new Date(a.data.createdAt).valueOf() - new Date(b.data.createdAt).valueOf();
	if (timeDiff !== 0) return timeDiff;
	return a.id.localeCompare(b.id);
}

export function getWikiCallNumbers(allEntries: WikiEntry[]): Map<string, string> {
	const callNumbers = new Map<string, string>();

	for (const section of WIKI_SECTIONS) {
		const sectionEntries = allEntries
			.filter((entry) => entry.data.type === section.type)
			.sort(compareEntriesForCallNumber);

		sectionEntries.forEach((entry, index) => {
			const number = (section.base + index + 1).toString(16).toUpperCase().padStart(4, "0");
			callNumbers.set(entry.id, number);
		});
	}

	return callNumbers;
}

export function getEntryTimestamp(entry: WikiEntry): number {
	return new Date(entry.data.updatedAt || entry.data.createdAt).valueOf();
}
