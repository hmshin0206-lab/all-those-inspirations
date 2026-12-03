import { framesOf, type Frame } from './posts';

// The career as one story, drawn as a river: each stream is a skill, joining where it was learned and carried on to now.
// Facts from the 2606 resume; numbers cleared for publishing on 2026-12-03.
export const LEAD = 'Fifteen years, three industries, one job underneath: making technology make sense to the people it is for. Each move took me toward the thing I could not yet do.';
export const START = 2011, END = 2026.9;

type Work = { frame: Frame; caption: string; href?: string };
const works = (key: string, picks: [number, string, string?][]): Work[] =>
  picks.map(([i, caption, href]) => ({ frame: framesOf(key)[i], caption, href })).filter((w) => w.frame);
const one = (key: string, caption: string, href: string): Work[] => works(key, [[0, caption, href]]);

export const STAGES = [
  {
    id: 'lg', org: 'LG Electronics', short: 'LG Electronics', years: '2011 – 2016', y0: 2011, y1: 2016.4,
    title: 'Learning how a big system works',
    learned: 'How a large company plans and decides, and how to turn technical specs into stories people care about.',
    missing: 'Decisions moved slowly, and rarely on data.',
    skills: ['Storytelling', 'Systems'],
    did: ['Sustainability reports that helped place LG as a DJSI industry leader', 'R&D budgets and venture reviews in the CTO office', 'TV launch stories for European markets'],
    works: works('_portfolio', [[5, 'Sustainability report'], [6, 'Environmental report']]),
  },
  {
    id: 'jhu', org: 'Johns Hopkins Carey', short: 'Johns Hopkins', years: '2016 – 2017', y0: 2016.4, y1: 2017.9,
    title: 'Stepping out to learn data and design',
    learned: 'Design thinking, and analysis as a habit rather than a report.',
    missing: 'I wanted somewhere fast to use it.',
    skills: ['Design thinking', 'Data'],
    did: ['M.S. in Marketing', 'Teaching assistant, Data Science and Business Intelligence', 'Design Leadership course, notes kept on this blog'],
    works: [
      ...one('w2-empathize', 'Week 2: Empathize', '/posts/w2-empathize/'),
      ...one('w4-persona', 'Week 4: Persona', '/posts/w4-persona/'),
      ...one('afterglow-of-the-eight-weeks', 'Afterglow of the eight weeks', '/posts/afterglow-of-the-eight-weeks/'),
    ],
  },
  {
    id: 'line', org: 'LINE+', short: 'LINE+', years: '2018 – 2022', y0: 2017.9, y1: 2022.6,
    title: 'Moving faster, deciding with data',
    learned: 'Lean decisions, structured thinking, and owning a product roadmap.',
    missing: 'Finance, the part of tech I had always avoided, and working globally in English.',
    skills: ['Product', 'Growth'],
    did: ['Campaigns for 200M+ users in Japan, Taiwan and Thailand', 'Discover launch: 0.65M new users', 'Product manager for LINE VOOM'],
    works: works('_portfolio', [[0, 'One-click like, global', '#archive'], [1, 'Campaign page', '#archive'], [2, 'Christmas Choir, Japan', '#archive'], [3, 'Campaign page', '#archive'], [4, 'Feature promotion', '#archive']]),
  },
  {
    id: 'kaia', org: 'Kaia', short: 'Kaia', years: '2022 – now', y0: 2022.6, y1: 2025.6,
    title: 'Taking on the part I used to avoid',
    learned: 'Finance, negotiation, and building with a small team where nothing is set yet.',
    missing: 'Doing more without a bigger team.',
    skills: ['Finance', 'Partnerships'],
    did: ['Developer community: 500+ developers', 'Korea marketing lead, Klaytn-to-Kaia rebrand', 'Business Development Lead for LINE Unifi'],
    works: [] as Work[],
  },
  {
    id: 'now', org: 'Now', short: 'Now', years: 'next', y0: 2025.6, y1: END,
    title: 'Making the work scale with AI',
    learned: 'This page, and the map of my posts on the home page, were built with AI tools.',
    missing: '',
    skills: ['AI'],
    did: ['AI-assisted analysis for business decisions', 'This site, built with AI tools', 'The map on the home page, placed by a machine reading of my posts'],
    works: [] as Work[],
  },
];

// How much each skill was used in each stage, 0 to 1. Once started, a stream never runs dry.
export const USE: Record<string, number[]> = {
  Storytelling: [1, 0.6, 0.9, 0.8, 0.6], Systems: [1, 0.4, 0.6, 0.6, 0.7], 'Design thinking': [0, 1, 0.8, 0.5, 0.6], Data: [0, 1, 1, 0.7, 1],
  Product: [0, 0, 1, 0.6, 0.7], Growth: [0, 0, 1, 0.9, 0.5], Finance: [0, 0, 0, 1, 0.8], Partnerships: [0, 0, 0, 1, 0.9], AI: [0, 0, 0, 0, 1],
};
// Oldest streams in the middle, newer ones on both sides, so the river widens instead of rising.
export const ORDER = ['AI', 'Finance', 'Product', 'Design thinking', 'Storytelling', 'Systems', 'Data', 'Growth', 'Partnerships'];
// Star colours by stage, from stellar temperature: warm and old at the centre, cooler and newer outside.
export const SHADE: Record<string, [number, number, number]> = { lg: [255, 186, 120], jhu: [255, 226, 160], line: [240, 240, 232], kaia: [176, 202, 255], now: [125, 170, 255] };
