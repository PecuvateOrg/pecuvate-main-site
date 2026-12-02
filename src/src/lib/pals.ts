// PALs: the public name for Pecuvate's engines (repos stay "<name>-engine").
// The public name lives ONLY here. To rename: change PALS, move pages/pals/, and add a
// redirect in netlify.toml from the old path (as /kits/ → /pals/ does).
export const PALS = { plural: 'PALs', singular: 'PAL', path: 'pals' } as const;

export const enginesUrl = () => `/${PALS.path}/`;
export const engineUrl = (slug: string) => `/${PALS.path}/${slug}/`;
export const engineHelpUrl = (slug: string, article?: string) => `/${PALS.path}/${slug}/help/${article ? `${article}/` : ''}`;

export type EngineStatus = 'available' | 'in-development';
// local: installed on the user's computer. online: hosted at <pal>.pecuvate.com.
export type EngineKind = 'local' | 'online';

export interface Engine {
  slug: string;
  name: string; // e.g. "Finance" → shown as "Finance PAL"
  status: EngineStatus;
  kind: EngineKind;
  summary: string;
  // Which AI apps it works with: shown on the PAL's page.
  worksWith: string;
  forWho: string;
  tools: { title: string; body: string }[];
  // Where the customer's data lives: shown first under "Good to know".
  dataNote: string;
  notes: string[];
  // Problem-led page (owner, 2026-12-01). Pages without these fall back to summary.
  heroTitle?: string;
  problems?: string[];
  examples?: string[];
  faqs?: { q: string; a: string }[];
  // Off the site entirely: no page, no homepage card (owner, 2026-12-01).
  hidden?: boolean;
  // Interim route while the engine is in development, if one exists.
  interim?: { label: string; href: string };
}

const allEngines: Engine[] = [
  {
    slug: 'finance',
    name: 'Finance',
    hidden: true,
    status: 'in-development',
    kind: 'local',
    summary:
      'Keep your company’s books and prepare draft year-end accounts and corporation tax figures by asking your AI app. Filing once you approve is planned.',
    worksWith: 'Claude Desktop, on your own computer. More desktop AI apps as they add support for local connectors.',
    forWho: 'Founders and small teams who already use an AI app: UK limited companies, companies limited by guarantee, community interest companies and unincorporated clubs, filing micro-entity accounts. Not for registered charities.',
    tools: [
      { title: 'Find your company', body: 'Looks up Companies House, your last accounts and your deadlines from the company name alone.' },
      { title: 'Bring in bank lines', body: 'Reads a statement download or a one-off bank connection, and proves every line against your balance.' },
      { title: 'Draft the accounts', body: 'Records each line, asks short questions about anything unclear, and drafts the accounts and tax figures with a plain summary.' },
      { title: 'File on approval (planned)', body: 'Will show you exactly what will be filed, and file only when you say so.' },
    ],
    dataNote: 'It runs on your own computer, or inside your AI app’s workspace when you only want draft accounts. Your data never reaches Pecuvate. Your AI app reads it under that app’s own terms, and filing sends your accounts to Companies House and HMRC through the filing software you choose. Keep your books private and back them up somewhere private.',
    notes: [
      'This is software, not an accountancy service and not tax advice. You, as director, are responsible for the accounts and returns, and nothing is filed without your approval.',
      'Not covered yet: VAT returns, running payroll (it recommends a payroll platform), capital allowances on fixed assets, periods longer than 12 months, and anything above micro-entity size.',
    ],
    interim: { label: 'View the Finance Kit on GitHub ↗', href: 'https://github.com/PecuvateOrg/finance-kit' },
  },
  {
    slug: 'pecusign',
    name: 'E-Sign',
    status: 'in-development',
    kind: 'online',
    summary:
      'Your AI writes the agreement; PecuSign, Pecuvate’s e-signature service, sends it, collects the signatures and gives you back one sealed copy.',
    worksWith: 'AI apps that support online connectors (MCP), such as Claude, on the web, desktop or phone.',
    heroTitle: 'Get documents signed without leaving your AI.',
    problems: [
      'You write the document in one app, upload it to another and chase signers from a third.',
      'Signing tools charge a monthly fee per user for something you do now and then.',
      'Signed copies end up scattered across inboxes, with no single record of who signed what.',
    ],
    examples: [
      'Send this board resolution to both directors, one after the other.',
      'Who still hasn’t signed the volunteer agreement? Send them a reminder.',
      'Show me who will receive this PDF, then send it once I approve.',
    ],
    faqs: [
      { q: 'Is an electronic signature legally valid?', a: 'Yes. Electronic signatures are recognised in the UK under the Electronic Communications Act 2000. Each signed copy carries a certificate of what happened and an independent timestamp.' },
      { q: 'Can every document be signed this way?', a: 'Most can. Some, such as certain deeds, have extra formality rules, so check those before sending.' },
      { q: 'How do signers sign?', a: 'Each signer gets an email, reads the document, types or draws their signature and confirms with a code sent to their email. They don’t need an account or an AI app.' },
      { q: 'How long are my files kept?', a: 'Your documents pass through PecuSign only while they are being signed. Download and save the signed copy: the files are deleted 30 days after signing is complete. Paid storage keeps them locked for seven years.' },
    ],
    forWho: 'Organisations that send agreements, board papers or contracts for signature and want their AI app to handle it.',
    tools: [
      { title: 'Prepare', body: 'Your AI hands over the finished PDF and the signers, in any order you need.' },
      { title: 'Send on approval', body: 'You see exactly who will be emailed before anything goes out.' },
      { title: 'Sign', body: 'Signers sign from their email, confirmed with a one-time code.' },
      { title: 'Seal and return', body: 'Everyone gets one sealed PDF with a signing certificate and timestamp.' },
    ],
    dataNote: 'Your documents pass through PecuSign only while they are being signed. You download the signed copy and save it; we delete the files 30 days after completion. Paid storage keeps them locked for seven years.',
    notes: [
      'Electronic signatures are recognised in the UK under the Electronic Communications Act 2000. Some documents, such as certain deeds, have extra formality rules.',
    ],
  },
];

export const engines = allEngines.filter((e) => !e.hidden);

// Overview cards on /pals/: every PAL, with or without its own page.
// A card links to a page only when `slug` matches an entry in `engines`.
export interface PalCard {
  name: string; // shown as "<name> PAL"
  product?: string; // "Powered by …"
  status: EngineStatus | 'planned';
  kind?: EngineKind; // omitted until decided
  line: string;
  example: string;
  slug?: string;
  // Kept off the page until its description is ready (owner, 2026-12-01).
  hidden?: boolean;
}

export const palCards: PalCard[] = ([
  { name: 'E-Sign', product: 'PecuSign', status: 'in-development', kind: 'online', slug: 'pecusign',
    line: 'Send an agreement for signature from your AI. Check who will receive it before you send it, then get a signed copy back.',
    example: 'Show me who will receive this PDF, then send it to both directors once I approve.' },
  { name: 'Finance', hidden: true, status: 'in-development', kind: 'local', slug: 'finance',
    line: 'Books kept and year-end accounts prepared by your AI.',
    example: 'Check this bank statement against my books and flag anything that doesn’t match.' },
  { name: 'Inbox', product: 'PecuBox', status: 'in-development', kind: 'online',
    line: 'Build a Google-powered inbox around how your team handles email. Choose what people see, how messages are grouped and which enquiries need attention.',
    example: 'Give our bookings team a shared inbox grouped by venue, with unanswered enquiries at the top.' },
  { name: 'Bookings', product: 'PecuBook', status: 'in-development', kind: 'online',
    line: 'Build a members platform around the way your business takes bookings. Choose how members book, transfer or cancel sessions, using tools we developed running our own programmes.',
    example: 'Let members move their booking to another session themselves, as long as there’s a space.' },
  { name: 'Compliance', hidden: true, status: 'in-development', kind: 'online',
    line: 'Company decisions, registers and filings kept in order.',
    example: 'What’s due at Companies House this quarter?' },
  { name: 'Freelance', hidden: true, status: 'planned',
    line: 'Freelancers onboarded, contracted and paid your way.',
    example: 'Onboard our new coach and send them the agreement to sign.' },
  { name: 'Patron', hidden: true, status: 'planned',
    line: 'Run donations and supporter campaigns, built on our Heroes platform.',
    example: 'Start a campaign to fund new equipment and thank everyone who gives.' },
] as PalCard[]).filter((c) => !c.hidden);
