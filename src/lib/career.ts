import { framesOf, type Frame } from './posts';

// The Work page as a small book: four chapters of career, one of working with AI, then the archive.
// Facts from the 2606 resume and the existing site only; numbers cleared for publishing on 2026-12-03.
export const LEAD = 'Fifteen years, three industries, one job underneath: making technology make sense to the people it is for.';
export const START = 2011, END = 2026.9;

export type Plate = { frame: Frame; caption: string; credit: string; href?: string };
const plate = (key: string, i: number, caption: string, credit: string, href?: string): Plate[] => {
  const frame = framesOf(key)[i];
  return frame ? [{ frame, caption, credit, href }] : [];
};

export type Stage = {
  id: string; num: string; org: string; short: string; years: string; y0: number; y1: number;
  title: string; role: string; work: string; result: string;
  turn?: string; // only at the real turning points
  now?: string; // the current chapter ends on what I am working on, not on a next job
  skills: { name: string; at: number }[];
  lead: Plate[]; notes: Plate[];
  layout: 'text-left' | 'text-right' | 'tall' | 'diagram';
};

export const STAGES: Stage[] = [
  {
    id: 'lg', num: 'I', org: 'LG Electronics', short: 'LG Electronics', years: '2011 – 2016', y0: 2011, y1: 2016.5,
    title: 'Learning how a big system works',
    role: 'My first job was explaining a large company to the people outside it: in the Green Strategy department, then the CTO office, then TV marketing communications.',
    work: 'I helped plan and produce LG’s sustainability and environmental reports. In the CTO office I tracked R&D budgets for global labs and reviewed venture investments. In TV marketing I turned technical specs into product stories for European markets.',
    result: 'The sustainability report helped position LG as a DJSI industry leader, and the same storytelling contributed to LG’s first CES Innovation Awards for sustainability, for three products.',
    turn: 'What I missed was speed, and decisions that rested on data. So I went back to school.',
    skills: [{ name: 'Storytelling', at: 2011 }, { name: 'Systems', at: 2011.6 }],
    lead: plate('_portfolio', 5, 'LG Electronics Sustainability Reports, 2011–2012 and 2012–2013.', 'I worked on planning and production in the Green Strategy department.'),
    notes: plate('_portfolio', 6, 'Environmental Reports, 2011 and 2012.', 'Same team, same years.'),
    layout: 'text-left',
  },
  {
    id: 'jhu', num: 'II', org: 'Johns Hopkins Carey Business School', short: 'Johns Hopkins', years: '2016 – 2017', y0: 2016.5, y1: 2017.9,
    title: 'Stepping out to learn data and design',
    role: 'A year in Baltimore for an M.S. in Marketing, on a merit scholarship, finishing in Beta Gamma Sigma.',
    work: 'I was a research and teaching assistant for Data Science and Business Intelligence and the marketing programme’s lead ambassador. I wrote up a Design Leadership course week by week, on this blog.',
    result: 'Design thinking and analysis stopped being subjects and became habits. The notes are still here, and the method is how I start most projects.',
    skills: [{ name: 'Design thinking', at: 2016.6 }, { name: 'Data', at: 2017 }],
    lead: plate('w2-empathize', 2, 'A sticky-note map of the student journey: before, during and after school.', 'Design Leadership, week 2. My notes.', '/posts/w2-empathize/'),
    notes: plate('w4-persona', 0, 'A persona and empathy map for a graduate student.', 'Week 4.', '/posts/w4-persona/'),
    layout: 'text-right',
  },
  {
    id: 'line', num: 'III', org: 'LINE+', short: 'LINE+', years: '2018 – 2022', y0: 2017.9, y1: 2022.6,
    title: 'Moving faster, deciding with data',
    role: 'Product marketing manager for LINE’s social services, then product manager for LINE VOOM.',
    work: 'I led growth and brand campaigns for a 200M+ user base in Japan, Taiwan and Thailand, with creative and agency partners. As product manager I drove LINE VOOM’s roadmap and feature launches through its rebrand, with regional teams in all three markets.',
    result: 'The Discover launch in March 2020 brought in 0.65M new users. I learned to decide quickly, to structure a problem before solving it, and to own a roadmap.',
    turn: 'What pulled me on was finance, the part of technology I had always avoided, and working globally in English.',
    skills: [{ name: 'Growth', at: 2018 }, { name: 'Product', at: 2020.3 }],
    lead: plate('_portfolio', 2, 'LINE 7th Anniversary Drawing Challenge, Japan, 2018.', 'Campaign page. I ran the campaign as product marketing manager.', '#archive'),
    notes: [
      ...plate('_portfolio', 0, 'One-click like, global, 2019.', 'Feature promotion.', '#archive'),
      ...plate('_portfolio', 1, 'Neta Card, global, 2018.', 'Feature promotion.', '#archive'),
    ],
    layout: 'tall',
  },
  {
    id: 'kaia', num: 'IV', org: 'Kaia DLT Foundation', short: 'Kaia', years: '2022 – now', y0: 2022.6, y1: END,
    title: 'Taking on the part I used to avoid',
    role: 'Three roles at a blockchain foundation: developer community manager, Korea marketing lead, and now Business Development Lead and project lead for LINE Unifi.',
    work: 'I ran community programmes for 500+ developers and launched the Kaia Ambassador Program. I led the rebrand from Klaytn to Kaia end to end: brand architecture, a new website and the launch campaigns. For LINE Unifi I handle contract negotiations, the delivery timeline and reporting to leadership, after leading its go-to-market in Korea.',
    result: 'Finance and negotiation, learned on the job, and how to build with a small team where nothing is set yet.',
    now: 'What I am working on now: how a small team does the work of a bigger one, with AI taking on the routine analysis. Chapter V shows how I work with it.',
    skills: [{ name: 'Partnerships', at: 2022.7 }, { name: 'Finance', at: 2024.2 }, { name: 'AI', at: 2025.4 }],
    lead: [], notes: [],
    layout: 'diagram',
  },
];

// The three Kaia roles, drawn as a diagram instead of a picture (no public images yet).
export const KAIA_ROLES = [
  { role: 'Developer community', what: '500+ developers, the Kaia Ambassador Program' },
  { role: 'Korea marketing lead', what: 'The Klaytn-to-Kaia rebrand, LINE Unifi go-to-market' },
  { role: 'Business Development Lead', what: 'LINE Unifi: contracts, delivery, reporting' },
];

export const SKILLS = STAGES.flatMap((s) => s.skills.map((k) => ({ ...k, stage: s.id, href: k.name === 'AI' ? '#ai' : `#${s.id}` }))).sort((a, b) => a.at - b.at);
