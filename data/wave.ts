/**
 * Everything the site says. Facts here match the repo audit; if a project's status changes, this is the file to edit.
 */
import type { StaticImageData } from "next/image";
import type { Gesture } from "@/components/wave/Hand";
// imported, not linked, so each screen comes with a tiny blurred copy to show while it loads
import relayhelp from "@/public/work/relayhelp.jpg";
import relayhelpPhone from "@/public/work/relayhelp-phone.jpg";
import haulrr from "@/public/work/haulrr.jpg";
import haulrrPhone from "@/public/work/haulrr-phone.jpg";
import ise from "@/public/work/ise.jpg";
import isePhone from "@/public/work/ise-phone.jpg";
import honeybyte from "@/public/work/honeybyte.jpg";
import honeybytePhone from "@/public/work/honeybyte-phone.jpg";
import shipper from "@/public/work/shipper.jpg";
import shipperPhone from "@/public/work/shipper-phone.jpg";
import mintro from "@/public/work/mintro.jpg";
import mintroPhone from "@/public/work/mintro-phone.jpg";
import bean from "@/public/work/bean.jpg";
import beanPhone from "@/public/work/bean-phone.jpg";
import nullapt from "@/public/work/nullapt.jpg";
import nullaptPhone from "@/public/work/nullapt-phone.jpg";
import peeksy from "@/public/work/peeksy.jpg";
import peeksyPhone from "@/public/work/peeksy-phone.jpg";
import remoteDevKit from "@/public/work/remote-dev-kit.jpg";

export const wave = {
  name: "Wave",
  email: "wavedidwhat@gmail.com",
  /** quicker ways to reach me. Leave one empty and its button doesn't show */
  whatsapp: "", // digits only, with the country code
  call: "https://cal.com/enoch-omosebi", // booking page, e.g. Cal.com
  city: "Lagos",
  github: "https://github.com/Enochthedev",
  youtube: "https://youtube.com/@wavedidwhat",
  behance: "https://www.behance.net/enochomosebi",
};

export interface Work {
  slug: string;
  name: string;
  /** the headline, first person */
  did: string;
  line: string;
  role: string;
  status: string;
  stack: string[];
  icon: string;
  /** the project's own colour */
  brand: string;
  shot: { src: StaticImageData; alt: string };
  /** case studies about it, elsewhere */
  cases?: { label: string; href: string }[];
  /** a short silent film of the product, for the work page */
  film?: { src: string; poster: string; alt: string };
  /** the same product at phone size */
  phone?: StaticImageData;
  /** before and after, one line each */
  before: string;
  after: string;
  link?: { label: string; href: string };
  count: Gesture;
  story: { title: string; body: string[] }[];
}

export const work: Work[] = [
  {
    slug: "relayhelp",
    before: "Customers wait in a tool nobody opens.",
    after: "Whoever knows the answer replies, from the chat they already have open.",
    name: "RelayHelp",
    did: "Customer support has friction. This is the oil.",
    line: "Customers write to you from your website. Your team answers from Slack, Discord or Telegram, where they already are all day.",
    role: "Product lead engineer",
    status: "Live",
    stack: ["TypeScript", "NestJS", "Next.js", "Prisma", "Postgres", "Redis"],
    icon: "/icons/relayhelp.svg",
    brand: "#CE203A",
    phone: relayhelpPhone,
    shot: { src: relayhelp, alt: "RelayHelp home page: Reply to customers like you reply to your team" },
    link: { label: "Try RelayHelp free", href: "https://relayhelp.dev" },
    cases: [{ label: "Designing RelayHelp", href: "https://www.behance.net/gallery/260787037/Designing-RelayHelp" }],
    film: { src: "/work/relayhelp-film.mp4", poster: "/work/relayhelp-film.jpg", alt: "Silent simulation: a customer asks a question on a website, it arrives in the team chat, Maya claims it and replies there, and the customer gets the answer." },
    count: "one",
    story: [
      {
        title: "What was wrong",
        body: [
          "Your team answers each other in seconds. Your customers wait, because their messages sit in a separate tool somebody has to remember to open.",
        ],
      },
      {
        title: "The fix",
        body: [
          "A customer writes from your website or by email. It shows up as a thread in your team's chat. Whoever knows the answer claims it and replies there, and the customer gets it like any normal message.",
          "If someone else takes over, a short catch-up note tells them what's been said, so the customer doesn't have to start again. Only your team can see it.",
        ],
      },
      {
        title: "The details that took a while",
        body: [
          "The dashboard was drawn four times.",
          "The brand's red on cream looks great on a headline and is hard work in a paragraph. So the product got its own darker set of colours that tired eyes can read.",
          "Inside the customer's chat you see your own name and your own colour. RelayHelp is one small line at the bottom.",
        ],
      },
      {
        title: "When something fails",
        body: [
          "Chat apps go down sometimes. RelayHelp keeps its own copy of the conversation, so a reply that didn't go through can be sent again.",
        ],
      },
      {
        title: "Where it's at",
        body: [
          "It's live, and there's a free plan to try it with.",
        ],
      },
    ],
  },
  {
    slug: "haulrr",
    before: "A stranger on Instagram, a customs form, and a week of “any update?”",
    after: "One photo, one price, and you always know where it is.",
    name: "Haulrr",
    did: "Movement without interruption.",
    line: "Send a parcel from Lagos to the UK or the US, or across town the same day. Take a photo, say what it is, see one price, and a rider comes to your door.",
    role: "Product engineer, with a team",
    status: "In build, waitlist open",
    stack: ["TypeScript", "React Native", "Expo", "Vitest"],
    icon: "/icons/haulrr.svg",
    brand: "#1A1A1A",
    link: { label: "Join the Haulrr waitlist", href: "https://haulrr.app" },
    cases: [
      { label: "One parcel, three apps", href: "https://www.behance.net/gallery/260556875/Haulrr-One-parcel-three-apps-UIUX-Case-Study" },
      { label: "A lot to say, little time", href: "https://www.behance.net/gallery/260715649/Haulrr-A-lot-to-say-little-time-UIUX-Case-Study" },
    ],
    phone: haulrrPhone,
    shot: { src: haulrr, alt: "Haulrr home page: Where is it going? Snap. Yap. Send." },
    film: { src: "/work/haulrr-film.mp4", poster: "/work/haulrr-film.jpg", alt: "Silent film: snap a photo, say what it is, who it’s for and where they are, and the label writes itself. One tap sends it, and the parcel is followed from Lagos to Houston. Demo data." },
    count: "two",
    story: [
      {
        title: "What was wrong",
        body: [
          "You want to send something to family abroad. So you trust a stranger on Instagram, fill in customs forms, and spend the week asking for updates on WhatsApp.",
        ],
      },
      {
        title: "The fix",
        body: [
          "Take a photo and say what it is and who it's for. The form fills itself in, and you check it. You see one price before a rider comes, with the flight, the customs duty and delivery to the door already in it.",
          "Then you follow it in plain words: “Over the Atlantic. Kemi gets it on Saturday.”",
        ],
      },
      {
        title: "One parcel, three apps",
        body: [
          "The person sending, the rider and the office each get their own. The rider's has one turn, one street and one big button, because it's read on a moving bike, with gloves on, in the sun.",
          "The office opens on whatever needs a person: what happened, how long someone has waited, and what to do next.",
        ],
      },
      {
        title: "The bad days got designed too",
        body: [
          "Payment failed. Nobody's home. Customs has a question. The network has gone. Each of those has its own screen that says what happened and what you can do about it.",
        ],
      },
      {
        title: "My part of it",
        body: [
          "The interface, the mobile apps and the backend, plus the research and the business logic underneath. It's a team's product, not mine alone.",
        ],
      },
      {
        title: "Where it's at",
        body: [
          "It's still being built, so you can't book a parcel yet. The waitlist is open.",
        ],
      },
    ],
  },
  {
    slug: "ise",
    before: "“I know a guy.” And then you hope.",
    after: "Somebody has met them, face to face.",
    name: "Ișę",
    did: "Na our guy má fò.",
    line: "Everyone “knows a guy”. Ișę goes and meets them first. It's for finding a plumber, an electrician or a cleaner in Lagos and Ibadan you can let into your home.",
    role: "Founder, with a small team",
    status: "Still being built",
    stack: ["NestJS", "Drizzle", "Postgres", "BullMQ", "Next.js"],
    icon: "/icons/ise.svg",
    brand: "#EE1E25",
    phone: isePhone,
    shot: { src: ise, alt: "Ișę home page: Find a plumber, electrician or cleaner you can actually trust" },
    film: { src: "/work/ise-film.mp4", poster: "/work/ise-film.jpg", alt: "Silent design preview: an electrician is checked in person line by line, then the Ișę site switches from English to Nigerian Pidgin. It ends on “Na our guy má fò.” Sample profile." },
    count: "three",
    story: [
      {
        title: "What's wrong",
        body: [
          "Your tap is leaking, so you ask around. Somebody's cousin knows a plumber. You let them in and hope.",
          "It's no better for the plumber. A good one can spend years earning trust on one street, and start from nothing on the next.",
        ],
      },
      {
        title: "The idea",
        body: [
          "Ișę means “work” in Yoruba. A person meets each worker, checks who they are and sees where they work. Only then can they take a job.",
          "You can read the site in English or Nigerian Pidgin.",
        ],
      },
      {
        title: "Where it's at",
        body: [
          "The website is built, and the app behind it is in progress. Booking a job and paying safely come next, and they aren't built yet.",
        ],
      },
    ],
  },
  {
    slug: "remote-dev-kit",
    before: "An afternoon of setup before anyone sees it.",
    after: "One command, and a link you can send.",
    name: "Remote Dev Kit",
    did: "“It works on my laptop.” Great. Now send the link.",
    line: "For developers who want to show their work, not set up servers. One command puts a project on your own server and hands you a link.",
    role: "Product engineer",
    status: "On the VS Code Marketplace",
    stack: ["TypeScript", "VS Code API", "Docker", "Traefik"],
    icon: "/icons/rdk.svg",
    brand: "#1A1917",
    shot: { src: remoteDevKit, alt: "Remote Dev Kit listed on the Visual Studio Marketplace" },
    link: {
      label: "Get it for VS Code",
      href: "https://marketplace.visualstudio.com/items?itemName=wavestudio.remote-dev-kit",
    },
    film: { src: "/work/remote-dev-kit-film.mp4", poster: "/work/remote-dev-kit-film.jpg", alt: "Silent simulation: one command builds a project on a server and gives it a link, then an edit made locally shows up on that page." },
    count: "four",
    story: [
      {
        title: "What was wrong",
        body: [
          "You've built something and you want one person to see it. First, though, there's a server to set up, an address to point at it and a certificate to sort out. There goes the afternoon.",
        ],
      },
      {
        title: "The fix",
        body: [
          "Connect your server once. After that, one command builds the project there and gives you a link that works for anyone.",
          "Keep editing on your laptop, and the page behind the link keeps up with you.",
        ],
      },
      {
        title: "The careful part",
        body: [
          "Stopping a project keeps its data. Destroying one wipes it, and you get told that before it happens.",
        ],
      },
    ],
  },
  {
    slug: "honeybyte",
    before: "A strange text, and a guess.",
    after: "A short lesson, and a pause before the tap.",
    name: "Honeybyte",
    did: "Scammers practise. Now you can too.",
    line: "Short lessons and games that teach people to spot a scam before they tap it.",
    role: "Backend engineer, part of a larger team",
    status: "On iPhone and Android",
    stack: ["Python", "Django", "Postgres", "Celery", "Redis"],
    icon: "/icons/honeybyte.png",
    brand: "#F5A623",
    phone: honeybytePhone,
    shot: { src: honeybyte, alt: "Honeybyte home page: Digital safety habits, one lesson at a time" },
    link: { label: "honeybyteapp.com", href: "https://www.honeybyteapp.com" },
    film: { src: "/work/honeybyte-film.mp4", poster: "/work/honeybyte-film.jpg", alt: "Silent simulation: a made-up scam text arrives, the person stops to check, and its warning signs are pointed out one by one." },
    count: "five",
    story: [
      {
        title: "What it is",
        body: [
          "“Your parcel is held. Tap here to pay.” Honeybyte teaches people to spot messages like that and stop before they tap, one short lesson at a time.",
        ],
      },
      {
        title: "My part of it",
        body: [
          "The system behind the courses, and keeping it running. It's somebody else's product with a bigger team, and I'm one engineer on it. Joining a codebase that already has its own habits is a skill too.",
        ],
      },
    ],
  },
];

/** Everything that didn't fit on one hand. Each has a row in the list and a page of its own at /work/<slug>. */
export interface Side {
  /** also names its pictures: logo-<slug>.webp, and print-<slug>.webp if it has an old print */
  slug: string;
  name: string;
  print?: boolean;
  /** no logo yet, so its sticker is cut from the print. Add the logo with tools/cutouts/stickers.py and drop this */
  noLogo?: boolean;
  /** the row in the list, and the first thing the page says */
  line: string;
  whose: string;
  /** the page's headline */
  did: string;
  part: string;
  stack: string[];
  before: string;
  after: string;
  /** how using it goes, in order */
  steps: string[];
  link?: { label: string; href: string };
  /** the product on its devices. Without these the page falls back to the print */
  brand?: string;
  shot?: Work["shot"];
  phone?: Work["phone"];
  /** said under the screens, e.g. when the data in them is made up */
  note?: string;
}

export const also: Side[] = [
  {
    slug: "shipper", name: "Shipper", print: true, whose: "Contract, larger team",
    line: "Lets people put the app they made on a web address they own",
    did: "Your app deserves its own front door.",
    part: "Custom web addresses, from checking who owns one to sending visitors to the right app",
    stack: ["TypeScript", "Cloudflare Workers", "Next.js", "Prisma"],
    before: "The app is yours. The address says it's somebody else's.",
    after: "Type the name you own, and your app opens.",
    steps: ["A customer adds the web address they own.", "Shipper checks it's really theirs.", "Somebody types that address.", "The right app answers."],
    link: { label: "shipper.now", href: "https://shipper.now" },
    brand: "#0E1512", phone: shipperPhone,
    shot: { src: shipper, alt: "Shipper home page: build a full company by chatting with AI" },
  },
  {
    slug: "giga", name: "GIGA", print: true, noLogo: true, whose: "Contract",
    line: "The system behind an app for shopping, rides, deliveries, hotels and payments",
    did: "Shopping, rides and hotel rooms. One system keeps up.",
    part: "Everything behind the screens. The app people see was built by someone else",
    stack: ["TypeScript", "Express", "Postgres", "Redis", "BullMQ"],
    before: "One big system, with everything leaning on everything.",
    after: "Smaller pieces, moved one at a time while people kept using the app.",
    steps: ["The app asks for a ride, a room or a refund.", "It always knocks on the same door.", "Whoever handles that kind of thing answers.", "If one of them is down, the others carry on."],
  },
  {
    slug: "mintro", name: "Mintro", print: true, whose: "Contract",
    line: "Shows contractors which jobs actually make money",
    did: "Busy isn't the same as making money.",
    part: "Everything behind the screen, including how each payment gets sorted",
    stack: ["Supabase", "Postgres", "Deno", "Plaid", "QuickBooks"],
    before: "A pile of receipts and a feeling that it went well.",
    after: "The jobs that paid, and the ones that only kept you busy.",
    steps: ["Connect the bank account, and QuickBooks.", "Transactions come in and get sorted.", "Costs land on the job they belong to.", "See which jobs were worth it."],
    link: { label: "Open Mintro", href: "https://mintro-pi.vercel.app" },
    brand: "#0F4C3A", phone: mintroPhone,
    shot: { src: mintro, alt: "Mintro sign-in page" },
    note: "The sign-in page. What's behind it is people's money, so it stays there.",
  },
  {
    slug: "bean", name: "Bean Studio", print: true, whose: "Contract",
    line: "Gets an NFT purchase ready in Discord before the launch opens",
    did: "The drop opens. The paperwork is already signed.",
    part: "The Discord bot and the engine behind it",
    stack: ["Rust", "TypeScript", "Discord.js", "Postgres", "Redis"],
    before: "Click, prepare, sign, send. Too late.",
    after: "Prepared and signed early, so the click only has to send.",
    steps: ["Set it up in Discord, ahead of time.", "It gets prepared and signed early.", "The drop opens, and one click sends it.", "If a connection fails, the next one takes over."],
    link: { label: "beanstudio.xyz", href: "https://beanstudio.xyz" },
    brand: "#FFE27A", phone: beanPhone,
    shot: { src: bean, alt: "Bean Studio home page: Mildly organized. Wildly talented." },
  },
  {
    slug: "courierx", name: "CourierX", whose: "Mine, new design on the way",
    line: "Keeps an app's emails going out when the company sending them goes down",
    did: "An email provider goes down. Nobody notices.",
    part: "All of it",
    stack: ["Go", "Ruby on Rails", "Next.js", "Postgres", "Redis"],
    before: "One provider, and a bad day when it's having one.",
    after: "Six of them, ready to take over from each other.",
    steps: ["Your app asks for one email to be sent.", "The first provider is having a bad day.", "The next one picks it up.", "If the email itself is the problem, it stops and says so."],
    link: { label: "See the code", href: "https://github.com/courierX-dev/courierx" },
  },
  {
    slug: "nullapt", name: "nullApt", print: true, whose: "Mine, open source",
    line: "A safer way to add new skills to your AI tools",
    did: "Would you run a stranger's code? Check its papers first.",
    part: "All of it",
    stack: ["Go", "WebAssembly", "Next.js", "Postgres"],
    before: "Install it, and hope it only does what it says.",
    after: "Signed by its author, and shut out of anything it didn't ask for.",
    steps: ["Get a skill with one command.", "Its signature gets checked before anything runs.", "It runs in a box of its own.", "It can only touch what it declared up front."],
    link: { label: "See the code", href: "https://github.com/nullapt/nullapt" },
    brand: "#16A34A", phone: nullaptPhone,
    shot: { src: nullapt, alt: "nullApt home page: the secure package manager for MCP skills, with a list of skills" },
    note: "The skills listed here are examples.",
  },
  {
    slug: "peeksy", name: "Peeksy", print: true, whose: "Mine",
    line: "Short links that look good when you share them",
    did: "Great link. Shame about the preview.",
    part: "All of it",
    stack: ["TypeScript", "Cloudflare Workers", "Next.js", "Sanity"],
    before: "A random crop and half a title.",
    after: "The picture and the words you chose.",
    steps: ["Paste a long link.", "Design what people see before they tap.", "Share the short one.", "It shows up looking the way you meant it to."],
    link: { label: "peeksy.space", href: "https://peeksy.space" },
    brand: "#A954F7", phone: peeksyPhone,
    shot: { src: peeksy, alt: "Peeksy's studio for designing link previews" },
    note: "The links and numbers here are made up.",
  },
  {
    slug: "tiximo", name: "Tiximo", print: true, noLogo: true, whose: "Mine, in the works",
    line: "A chat bot that finds concerts and parties near you",
    did: "“So what's happening tonight?” Finally, an answer.",
    part: "All of it",
    stack: ["TypeScript", "Telegram", "Discord", "Postgres", "Redis"],
    before: "Five group chats, and still no plan.",
    after: "One question, and somewhere to be.",
    steps: ["Ask the way you'd ask a friend.", "It works out the place, the music and the day.", "Back comes what's on near you.", "It all happens in the chat you already use."],
  },
  {
    slug: "collabo", name: "Collabo", print: true, whose: "Mine, new design on the way",
    line: "Buy together: split the cart, the delivery fee or the subscription",
    did: "Split anything. Save everything.",
    part: "Product, design and build",
    stack: ["React Native", "Expo", "Next.js", "TypeScript"],
    before: "A full cart. Then the delivery fee shows up.",
    after: "Split it with people nearby, and everybody pays less.",
    steps: ["Start a Collabo for the thing you all want.", "Invite people and set the rules.", "Everybody pays their share.", "The money is held until the deal goes through."],
  },
];

/** how working together goes. Cut from an imaginary newspaper; short points only */
export const clippings: { title: string; body: string }[] = [
  { title: "First, we talk", body: "Tell me what you're making, who it's for and what's in the way. Messy is fine." },
  { title: "Next, we choose", body: "You'll know what goes in the first version, what can wait, and why. In plain words." },
  { title: "Then, it goes live", body: "I build it and get it to real people. Then we fix whatever they trip over." },
];

export interface Need {
  id: string;
  /** finishes "You:" */
  ask: string;
  gesture: Gesture;
  answer: string;
  proof: string;
  proofLink?: { label: string; href: string };
  cta: string;
  subject: string;
}

export const needs: Need[] = [
  {
    id: "hiring",
    ask: "I'm hiring",
    gesture: "open",
    answer: "You need someone who can take a problem and come back with something people use. That's the job I'm after, as a product engineer or a technical lead, on your team or starting a new one.",
    proof: "On Haulrr that meant the research, the screens, the mobile apps and the backend.",
    proofLink: { label: "See Haulrr", href: "/work/haulrr" },
    cta: "Ask me about a role",
    subject: "A role you might like",
  },
  {
    id: "lead",
    ask: "I need someone to lead the build",
    gesture: "one",
    answer: "Right now every decision lands on you, including the ones you'd rather not guess at. Hand me those. You'll hear what we're doing and why in plain words, from someone who's also building it.",
    proof: "That's the job on RelayHelp, and it's live.",
    proofLink: { label: "See RelayHelp", href: "/work/relayhelp" },
    cta: "Tell me about the build",
    subject: "I need a technical lead",
  },
  {
    id: "idea",
    ask: "I have an idea and nothing else",
    gesture: "pinch",
    answer: "That's enough to start. We find the one thing it has to do, build that, and let real people use it before you spend money on the second thing.",
    proof: "Remote Dev Kit started as one annoyance. Now anyone can install it in VS Code.",
    proofLink: { label: "See Remote Dev Kit", href: "/work/remote-dev-kit" },
    cta: "Tell me the idea",
    subject: "I have an idea",
  },
  {
    id: "stuck",
    ask: "Mine is half-built and stuck",
    gesture: "fist",
    answer: "You've already put time and money into it. Send it over, and you'll hear what's in the way, what's worth keeping and what I'd do next. Starting again is the last resort.",
    proof: "On GIGA, a live system got moved over piece by piece while people kept using the app.",
    proofLink: { label: "See GIGA", href: "/work/giga" },
    cta: "Send me the half",
    subject: "It's half-built",
  },
  {
    id: "nosy",
    ask: "I'm just being nosy",
    gesture: "shaka",
    answer: "Best reason to be here. Nothing to sign up for. Have a look around, or go and see how the work gets designed.",
    proof: "Four case studies are up on Behance so far.",
    proofLink: { label: "See them on Behance", href: "https://www.behance.net/enochomosebi" },
    cta: "Say hi anyway",
    subject: "Just being nosy",
  },
];

/** opens WhatsApp with the first message already written */
export const chat = (message: string) =>
  `https://wa.me/${wave.whatsapp}?text=${encodeURIComponent(message)}`;

export const mail = (subject: string) =>
  `mailto:${wave.email}?subject=${encodeURIComponent(subject)}`;
