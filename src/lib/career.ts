import { framesOf } from './posts';

// The career as one story: each stage, what it taught, one piece of work in full, and what moved me on.
// Facts from the 2606 resume; numbers cleared for publishing on 2026-12-03.
export const LEAD = 'Fifteen years, three industries, one job underneath: making technology make sense to the people it is for. Each move took me toward the thing I could not yet do.';
export const START = 2011, END = 2026.9;

const img = (key: string, i = 0) => framesOf(key)[i];

export const STAGES = [
  {
    id: 'lg', org: 'LG Electronics', short: 'LG Electronics', years: '2011 – 2016', y0: 2011, y1: 2016.5,
    title: 'Learning how a big system works',
    learned: 'How a large company plans and decides, and how to turn technical specs into stories people care about.',
    skills: [{ name: 'Storytelling', at: 2011 }, { name: 'Systems', at: 2011.6 }],
    work: {
      name: 'Sustainability and environmental reports', picture: img('_portfolio', 5),
      role: 'Marketing specialist, Green Strategy', scope: "LG's corporate sustainability report and environmental report, from planning to production.",
      result: "Helped position LG as a DJSI industry leader, and contributed to LG's first CES Innovation Awards for sustainability, for three products.",
    },
    also: ['TV launch stories for European markets, in TV marketing communications', 'R&D budgets and venture reviews in the CTO office'],
    next: 'What I missed was speed, and decisions that rested on data. So I went back to school.',
  },
  {
    id: 'jhu', org: 'Johns Hopkins Carey Business School', short: 'Johns Hopkins', years: '2016 – 2017', y0: 2016.5, y1: 2017.9,
    title: 'Stepping out to learn data and design',
    learned: 'Design thinking, and analysis as a habit rather than a report.',
    skills: [{ name: 'Design thinking', at: 2016.6 }, { name: 'Data', at: 2017 }],
    work: {
      name: 'Design Leadership, eight weeks of notes', picture: img('w2-empathize'), href: '/study-notes/',
      role: 'M.S. in Marketing, Beta Gamma Sigma', scope: 'A design thinking course, written up week by week, from empathy interviews to a final prototype.',
      result: 'The notes are still on this site, and the method is how I start most projects.',
    },
    also: ['Research and teaching assistant, Data Science and Business Intelligence', 'Marketing program lead ambassador'],
    next: 'I wanted somewhere fast to put it to work.',
  },
  {
    id: 'line', org: 'LINE+', short: 'LINE+', years: '2018 – 2022', y0: 2017.9, y1: 2022.6,
    title: 'Moving faster, deciding with data',
    learned: 'Lean decisions, structured thinking, and owning a product roadmap.',
    skills: [{ name: 'Growth', at: 2018 }, { name: 'Product', at: 2020.3 }],
    work: {
      name: "Feature campaigns for LINE's social service", picture: img('_portfolio', 2), href: '#archive',
      role: 'Product marketing manager', scope: 'Full-funnel campaigns for 200M+ users in Japan, Taiwan and Thailand, with creative and agency partners.',
      result: 'The Discover launch brought in 0.65M new users.',
    },
    also: ['Product manager for LINE VOOM: roadmap and feature launches through its rebrand', 'Campaign videos and pages, in the archive below'],
    next: 'What pulled me on: finance, the part of tech I had always avoided, and working globally in English.',
  },
  {
    id: 'kaia', org: 'Kaia DLT Foundation', short: 'Kaia', years: '2022 – now', y0: 2022.6, y1: END,
    title: 'Taking on the part I used to avoid',
    learned: 'Finance, negotiation, and building with a small team where nothing is set yet.',
    skills: [{ name: 'Partnerships', at: 2022.7 }, { name: 'Finance', at: 2024.2 }, { name: 'AI', at: 2025.4 }],
    work: {
      name: 'LINE Unifi', picture: undefined,
      role: 'Business Development Lead and project lead', scope: 'Contract negotiations, delivery timeline and reporting to leadership; before that, its go-to-market as Korea marketing lead.',
      result: 'Partner onboarding and user growth for the launch across the Kaia ecosystem.',
    },
    also: ['Led the rebrand from Klaytn to Kaia: brand architecture, a new website and the launch campaigns', 'Developer programmes for 500+ developers, and the Kaia Ambassador Program'],
    next: 'Now: bringing AI into business development, so a small team can do the work of a bigger one.',
  },
];
