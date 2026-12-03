import { framesOf, type Frame } from './posts';

// The Work page: one screen per chapter, each with three one-line roles, one picture and the numbers that prove it.
// Facts from the 2606 resume and the existing site only; numbers cleared for publishing on 2026-12-03.
export const LEAD = 'Fifteen years, three industries, one job underneath: making technology make sense to the people it is for.';

export type Plate = { frame: Frame; caption: string; credit: string; href?: string };
const plate = (key: string, i: number, caption: string, credit: string, href?: string): Plate | undefined => {
  const frame = framesOf(key)[i];
  return frame ? { frame, caption, credit, href } : undefined;
};

export type Stage = {
  id: string; num: string; org: string; short: string; years: string;
  title: string;
  points: [string, string][]; // [role or label, one line on what I did]
  figures: [string, string][]; // [the number or mark, what it means]
  plate?: Plate;
};

export const STAGES: Stage[] = [
  {
    id: 'lg', num: 'I', org: 'LG Electronics', short: 'LG Electronics', years: '2011 – 2016',
    title: 'Learning how a big system works',
    points: [
      ['Green Strategy', 'Sustainability and environmental reports'],
      ['CTO office', 'R&D budgets for global labs and venture reviews'],
      ['TV marketing communications', 'Product stories for European markets'],
    ],
    figures: [['DJSI', 'Industry leader, helped by the sustainability report'], ['3', 'Products in LG’s first CES Innovation Awards for sustainability']],
    plate: plate('_portfolio', 5, 'Sustainability Reports, 2011–2012 and 2012–2013.', 'I worked on planning and production.'),
  },
  {
    id: 'jhu', num: 'II', org: 'Johns Hopkins Carey Business School', short: 'Johns Hopkins', years: '2016 – 2017',
    title: 'Stepping out to learn data and design',
    points: [
      ['Degree', 'M.S. in Marketing, on a merit scholarship'],
      ['Assistant', 'Research and teaching, Data Science and Business Intelligence'],
      ['On this blog', 'Design Leadership, written up week by week'],
    ],
    figures: [['M.S.', 'Marketing, Johns Hopkins Carey'], ['ΒΓΣ', 'Beta Gamma Sigma'], ['8', 'Weeks of design notes, still online']],
    plate: plate('w2-empathize', 2, 'A sticky-note map of the student journey, week 2.', 'My course notes.', '/posts/w2-empathize/'),
  },
  {
    id: 'line', num: 'III', org: 'LINE+', short: 'LINE+', years: '2018 – 2022',
    title: 'Moving faster, deciding with data',
    points: [
      ['Product marketing manager', 'Growth and brand campaigns in Japan, Taiwan and Thailand'],
      ['Product manager', 'LINE VOOM roadmap and launches, through its rebrand'],
      ['What I learned', 'Lean decisions, structured problems, owning a roadmap'],
    ],
    figures: [['200M+', 'Users in the markets I marketed to'], ['0.65M', 'New users from the Discover launch, 2020'], ['3', 'Markets: Japan, Taiwan, Thailand']],
    plate: plate('_portfolio', 2, 'LINE 7th Anniversary Drawing Challenge, Japan, 2018.', 'I ran the campaign.', '#archive'),
  },
  {
    id: 'kaia', num: 'IV', org: 'Kaia DLT Foundation', short: 'Kaia', years: '2022 – now',
    title: 'Taking on the part I used to avoid',
    points: [
      ['Developer community', 'Community programmes and the Kaia Ambassador Program'],
      ['Korea marketing lead', 'The Klaytn-to-Kaia rebrand, end to end'],
      ['Business Development Lead', 'LINE Unifi: contracts, delivery and reporting'],
    ],
    figures: [['500+', 'Developers in community programmes'], ['Klaytn → Kaia', 'Brand architecture, new website, launch campaigns'], ['AI', 'What I am adding now: AI-assisted analysis']],
  },
];

// Kaia has no public pictures yet, so its three roles are drawn on paper instead.
export const KAIA_ROLES = [
  { role: 'Developer community', what: '500+ developers' },
  { role: 'Korea marketing lead', what: 'Brand architecture, new website, launch' },
  { role: 'Business Development Lead', what: 'LINE Unifi' },
];
