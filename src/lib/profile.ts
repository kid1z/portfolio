export const profile = {
	name: "Hiep Tran",
	github: "https://github.com/kid1z",
	linkedin: "https://www.linkedin.com/in/tran-hiep-390b441a9/",
	codepen: "https://codepen.io/asohhh",
};

export const achievements = [
	{
		title: "Top 3 Hackathon 2025",
		issuer: "CLT",
		year: "2025",
		description:
			"Third prize at the CLT Company Workshop Hackathon Festival, Season 4.",
		image: "/images/achievements/hackathon-web.jpg",
		imageAlt:
			"Hiep with his hackathon team holding the third prize board at the CLT Hackathon Festival Season 4",
	},
	{
		title: "Performance & Quality Award 2025",
		issuer: "CLT",
		year: "2025",
		description:
			"Recognised for exceptional contributions to the company's projects and ongoing activities.",
		image: "/images/achievements/award-web.jpg",
		imageAlt:
			"Performance & Quality certificate presented to Tran Quoc Hiep by CLT, dated 23 May 2025",
	},
];

export const projects = [
	{
		name: "Tiptap Table Free",
		category: "Open-source tooling",
		description:
			"Making rich-text tables accessible. A free, drop-in table toolkit for the Tiptap editor.",
		stack: ["Next.js", "TypeScript", "Tiptap"],
		image: "/images/tiptap.jpg",
		imageAlt:
			"The Tiptap Table Free editor with its table controls, from the original project demo",
		url: "https://github.com/kid1z/tiptap-table-free",
		className: "project-tiptap",
	},
	{
		name: "HealthScore",
		category: "Hackathon project",
		description:
			"From a food photo to nutritional insights. An AI-powered health experiment built for a CLV hackathon.",
		stack: ["Next.js", "Gemini", "Prisma"],
		image: "/images/cyberhealth.jpg",
		imageAlt:
			"The live CyberHealth welcome screen from the HealthScore project",
		url: "https://github.com/kid1z/healthscore",
		className: "project-health",
	},
];
