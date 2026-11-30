// Every word on the page lives here, so copy changes never touch layout code.
// Facts come from the Cutoff app itself (screens, settings, seed data); nothing here is invented.

export const SITE = {
  name: "Cutoff",
  // Absolute base for share images (og:image). NEXT_PUBLIC_SITE_URL overrides it (e.g. a custom domain later).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cutoff-landing-page.vercel.app",
  title: "Cutoff: a salary cutoff tracker for the 15th and 30th",
  description:
    "Cutoff shows what came in, what went out and what you can still spend before payday. Free, offline, Android first.",
  facebook: "https://www.facebook.com/profile.php?id=61596597945998",
  /**
   * Android APK, hosted as a GitHub release asset (permanent; Expo's own build links expire).
   * "latest/download/<name>" always serves the newest non-prerelease release's file, so shipping a new
   * build is: `gh release create android-vX.Y.Z cutoff-android.apk --latest`, with no change to this site.
   * GitHub serves it with Content-Disposition: attachment, so a tap downloads it straight away.
   */
  apk: "https://github.com/marklouisALTER/cutoff-landing-page/releases/latest/download/cutoff-android.apk",
  apkMeta: "APK · 136 MB · v1.0.0 preview",
} as const;

export const NAV = [
  { href: "#tour", label: "Tour" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
] as const;

export const CTA = {
  primary: "Message us on Facebook",
  primaryShort: "Message us",
  download: "Download for Android",
} as const;

export const HERO = {
  badge: "Free · Offline · Android first",
  headline: ["Know what’s left", "until the next"],
  highlight: "sweldo.",
  sub: "A salary cutoff tracker for the 15th and 30th. See what came in, what went out, and what you can still spend before payday.",
  note: "Your money data stays on your phone. No account, no ads.",
  chips: {
    left: { label: "Left to spend", value: "₱5,451.00" },
    loan: { label: "Loan payment", value: "TikTok PayLater" },
  },
} as const;

export type ScreenId = "home" | "quickadd" | "loans" | "summary" | "savings";

export interface TourStep {
  id: ScreenId;
  kicker: string;
  title: string;
  body: string;
  points: readonly string[];
  /** A fact from the screen, floated beside the phone. */
  chip: string;
  /** What the screen shows, for screen readers. */
  alt: string;
}

export const TOUR = {
  heading: "One cutoff at a time",
  sub: "Cutoff runs on your pay schedule, not the calendar month.",
  steps: [
    {
      id: "home",
      kicker: "Home",
      title: "Left to spend, front and centre",
      body: "The big number is what you can still spend until Fri, Nov 13, after the bills still due. Pay came in early? Tap Got my pay and the new cutoff starts today.",
      points: ["Days to payday on the card", "Edit the number with the pencil"],
      chip: "2 days to payday",
      alt: "Home screen: ₱5,451.00 left to spend until Fri, Nov 13, with a Got my pay button",
    },
    {
      id: "quickadd",
      kicker: "Quick add",
      title: "Log it before you forget it",
      body: "Spent, Income, Lend or Save. Pick a colored category, type the amount, done. The same sheet opens from the green plus on every tab.",
      points: ["Categories with their own colors", "Payroll, cash or GCash per record"],
      chip: "Loan payment · TikTok PayLater",
      alt: "Quick add screen: Spent tab with colored categories and Which loan? picker",
    },
    {
      id: "loans",
      kicker: "Loans",
      title: "Every pay-later in one list",
      body: "Add TikTok PayLater, SPayLater, a Maya credit card or an SSS salary loan once. When you log a Loan payment, pick which one it was.",
      points: ["Pay later, credit card, personal, SSS / Pag-IBIG", "Past payments keep the loan’s name"],
      chip: "5 loans, one list",
      alt: "Settings, Loans: TikTok PayLater, SPayLater, Maya credit card, Home Credit and SSS salary loan",
    },
    {
      id: "summary",
      kicker: "Summary",
      title: "Every payday this year, added up",
      body: "Received, spent, saved and lent, cutoff by cutoff. See which pay left you short and which one left something over.",
      points: ["Year totals, payday by payday", "Export when you need a copy"],
      chip: "₱487,500 received in 2026",
      alt: "Summary screen: money received, spent, saved and left over across 2026",
    },
    {
      id: "savings",
      kicker: "Savings",
      title: "Your ipon, all in one place",
      body: "Pag-IBIG MP2, an emergency fund, a digital bank. Set a goal, update the balance, and watch what you added this cutoff.",
      points: ["Goals with progress", "Maturity dates for MP2"],
      chip: "+₱1,500.00 this cutoff",
      alt: "Savings screen: ₱97,350.00 total across Pag-IBIG MP2, emergency fund, digital bank and crypto",
    },
  ] satisfies readonly TourStep[],
} as const;

export type FeatureVisual = "schedule" | "accounts" | "owed" | "bills" | "hidden";

export interface Feature {
  id: FeatureVisual;
  title: string;
  body: string;
}

export const FEATURES = {
  heading: "Built for how pay works here",
  sub: "Kinsenas and katapusan, holidays, GCash, and the money you lent a friend.",
  items: [
    {
      id: "schedule",
      title: "Paydays that move with holidays",
      body: "Set the 15th and 30th, or your own days. When payday lands on a weekend or holiday, Cutoff moves it to the day before.",
    },
    {
      id: "accounts",
      title: "Bank, e-wallet and cash",
      body: "Payroll, GCash, Maya or the cash in your wallet, each with its own card and balance.",
    },
    {
      id: "owed",
      title: "Who owes you",
      body: "Lend to a friend, log it, and see what is still out until it comes back.",
    },
    {
      id: "bills",
      title: "Bills before they bite",
      body: "Rent, water, internet. Bills still due come off Left to spend before you see it.",
    },
    {
      id: "hidden",
      title: "Hide the amounts",
      body: "One tap turns every peso into dots, for when someone is looking at your screen.",
    },
  ] satisfies readonly Feature[],
} as const;

/** Demo data from the app's own seed (cutoff/src/db/seedData.ts); "today" is Tue, Nov 10 2026. */
export const DEMO = {
  accounts: [
    { name: "Payroll", kind: "Bank", amount: "₱4,051.00", tone: "ledger" },
    { name: "E-wallet", kind: "GCash", amount: "₱1,250.00", tone: "capiz" },
    { name: "Cash", kind: "On hand", amount: "₱600.00", tone: "plain" },
  ],
  owed: [
    { name: "Paolo", amount: "₱5,000.00", note: "Overdue since Oct 31", late: true },
    { name: "Jessa", amount: "₱3,000.00", note: "Promised by Nov 15", late: false },
    { name: "Ken", amount: "₱2,000.00", note: "Promised by Nov 30", late: false },
  ],
  bills: [
    { name: "Rent", amount: "₱6,000.00", note: "Paid · due the 1st", paid: true },
    { name: "Electricity", amount: "₱1,850.00", note: "Paid · due the 8th", paid: true },
    { name: "Internet", amount: "₱450.00", note: "Due in 2 days", paid: false },
  ],
} as const;

export const STEPS = {
  heading: "Set up in a minute",
  items: [
    { n: "01", title: "Set your paydays", body: "The 15th and 30th, or the days your company pays." },
    { n: "02", title: "Add your accounts", body: "Payroll bank, GCash, cash. Type what each holds today." },
    { n: "03", title: "Log as you go", body: "Spent, Income, Lend or Save from the green plus." },
  ],
} as const;

export const PRIVACY = {
  heading: "Your money stays on your phone.",
  statement:
    "Cutoff keeps every record in an encrypted database on your device. Nothing is sent to us, there are no ads, and the backup file is yours to keep.",
  facts: [
    { title: "Encrypted on device", body: "Records sit in an encrypted SQLite database." },
    { title: "Works offline", body: "No signal at the jeep stop? Logging still works." },
    { title: "Backup you own", body: "Export a backup file and restore it on a new phone." },
  ],
} as const;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ = {
  heading: "Questions",
  items: [
    { q: "Is Cutoff free?", a: "Yes. The preview is free to download, with no ads." },
    {
      q: "Can I download it now?",
      a: "Yes, the Android preview. Tap Download for Android, open the file, and allow installs from your browser when Android asks. It is still in development, so tell us on Facebook what breaks.",
    },
    { q: "Is there an iPhone version?", a: "Not yet. Android comes first; iOS follows once the Android app is out." },
    {
      q: "Does it connect to my bank or GCash?",
      a: "No. You log records yourself, which is why nothing leaves your phone.",
    },
    {
      q: "What if I change phones?",
      a: "Export a backup from Settings, move the file, and restore it on the new phone.",
    },
  ] satisfies readonly FaqItem[],
} as const;

export const CLOSING = {
  heading: "Try the Android preview.",
  body: "Free, no account. Download it, log your next pay, and tell us on Facebook what you think.",
} as const;
