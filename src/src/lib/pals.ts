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
  // Interim route while the engine is in development, if one exists.
  interim?: { label: string; href: string };
}

export const engines: Engine[] = [
  {
    slug: 'finance',
    name: 'Finance',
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
      'Have documents signed electronically by asking your AI app, using PecuSign, Pecuvate’s e-signature service. Your AI writes the document; PecuSign collects the signatures, seals the signed copy and hands it back to you.',
    worksWith: 'AI apps that support online connectors (MCP), such as Claude, on the web, desktop or phone.',
    forWho: 'Organisations that send agreements, board papers or contracts for signature and want their AI app to handle it.',
    tools: [
      { title: 'Prepare', body: 'Takes the finished PDF and the signers, with an order if it matters: everyone at once, one after another, or some together and then the next.' },
      { title: 'Send on approval', body: 'Shows you who will be emailed and sends only when you confirm.' },
      { title: 'Sign', body: 'Each signer reads the document, agrees, types or draws their signature, and confirms with a code sent to their email.' },
      { title: 'Seal and return', body: 'Builds one signed PDF with a certificate of what happened and an independent timestamp, and sends it to everyone.' },
    ],
    dataNote: 'Your documents pass through PecuSign only while they are being signed. You download the signed copy and save it; we delete the files 30 days after completion. Paid storage keeps them locked for seven years.',
    notes: [
      'Electronic signatures are recognised in the UK under the Electronic Communications Act 2000. Some documents, such as certain deeds, have extra formality rules.',
    ],
  },
];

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
    line: 'Agreements prepared, sent and signed by your AI.',
    example: 'Show me who will receive this PDF, then send it to both directors once I approve.' },
  { name: 'Finance', hidden: true, status: 'in-development', kind: 'local', slug: 'finance',
    line: 'Books kept and year-end accounts prepared by your AI.',
    example: 'Check this bank statement against my books and flag anything that doesn’t match.' },
  { name: 'Inbox', product: 'PecuBox', status: 'in-development', kind: 'online',
    line: 'The inbox your team needs, on your Google mail.',
    example: 'Turn this week’s customer emails into a to-do list for the team.' },
  { name: 'Bookings', product: 'PecuBook', status: 'in-development', kind: 'online',
    line: 'Run your sessions on the rules we built for our own members platform.',
    example: 'Add a Saturday class for twelve people and email the regulars.' },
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
