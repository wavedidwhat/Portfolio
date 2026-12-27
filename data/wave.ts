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
import collabo from "@/public/work/collabo.jpg";
import collaboPhone from "@/public/work/collabo-phone.jpg";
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
  /** the same product at phone size */
  /** A short silent film of the product, for the work page */
  film?: { src: string; poster: string; alt: string };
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
    before: "Customers wait in a help desk nobody opens.",
    after: "Whoever knows the answer replies from the team chat.",
    name: "RelayHelp",
    did: "Customer support has friction. This is the oil.",
    line: "Customers write from your website or by email. Your team replies from the chat they already have open: Slack, Discord or Telegram. One conversation, no extra tab.",
    role: "Product lead engineer",
    status: "Pre-launch, waitlist open",
    stack: ["TypeScript", "NestJS", "Next.js", "Prisma", "Postgres", "Redis"],
    icon: "/icons/relayhelp.svg",
    brand: "#CE203A",
    phone: relayhelpPhone,
    shot: { src: relayhelp, alt: "RelayHelp home page: Reply to customers like you reply to your team" },
    link: { label: "relayhelp.dev", href: "https://relayhelp.dev" },
    film: { src: "/work/relayhelp-film.mp4", poster: "/work/relayhelp-film.jpg", alt: "Silent simulation: a customer asks a question on a website, it arrives in the team chat, Maya claims it and replies there, and the customer gets the answer." },
    count: "one",
    story: [
      {
        title: "What was wrong",
        body: [
          "Customers write on a website. The team lives in Slack, Discord or Telegram. A separate help desk is one more tab to watch, and when a ticket changes hands the customer often has to explain it all again.",
        ],
      },
      {
        title: "The fix",
        body: [
          "A customer writes in the chat bubble or by email, with no account needed. Their message opens a thread in the team's chat app. Someone claims it and replies there, and the reply goes back to the customer.",
          "Tag a teammate and RelayHelp writes a short catch-up note only the team can see. Every reply to a customer still comes from a person.",
        ],
      },
      {
        title: "The part nobody sees",
        body: [
          "The core doesn't depend on any one chat app. Slack, Discord and Telegram each plug in through an adapter, and RelayHelp keeps the ticket itself. Each delivery is saved alongside the change that caused it, so a failed one can be retried.",
        ],
      },
    ],
  },
  {
    slug: "haulrr",
    before: "Strangers on Instagram, customs forms, chasing updates on WhatsApp.",
    after: "A photo, a sentence, and a map that follows the parcel.",
    name: "Haulrr",
    did: "Movement without interruption.",
    line: "Take a photo, say what it is, and the form fills itself in. It's for sending parcels from Lagos to the UK and US, or across Lagos the same day.",
    role: "Product engineer, with a team",
    status: "In build",
    stack: ["TypeScript", "React Native", "Expo", "Vitest"],
    icon: "/icons/haulrr.svg",
    brand: "#1A1A1A",
    phone: haulrrPhone,
    shot: { src: haulrr, alt: "Haulrr home page: Where is it going? Snap. Yap. Send." },
    film: { src: "/work/haulrr-film.mp4", poster: "/work/haulrr-film.jpg", alt: "Silent film: snap a photo, say what it is, who it’s for and where they are, and the label writes itself. One tap sends it, and the parcel is followed from Lagos to Houston. Demo data." },
    count: "two",
    story: [
      {
        title: "What was wrong",
        body: [
          "Sending something to family abroad can mean trusting a stranger on Instagram, filling in customs forms, and chasing updates on WhatsApp.",
        ],
      },
      {
        title: "The fix",
        body: [
          "Take a photo and say what's inside and where it's going. The form gets filled in for you to check. After that you follow the parcel stop by stop, in plain words: “Over the Atlantic. Kemi gets it on Saturday.”",
          "There are three sides to it: an app for the person sending, an app for the rider, and an admin for the team that steps in when something goes wrong.",
        ],
      },
      {
        title: "My part of it",
        body: [
          "The interface, the mobile apps and the backend. The business side too: the research, and the logic the product runs on. It's a team's product, not mine.",
        ],
      },
      {
        title: "The part nobody sees",
        body: [
          "Every state a parcel can be in is written down once, with the moves allowed between them. Lost, refused and held at customs are on that list, not only delivered. Both apps share those rules, along with the ones for money and weight, and they're tested.",
        ],
      },
      {
        title: "Where it's at",
        body: [
          "It's still being built. The sender and rider apps run on a phone with demo data, and the admin is designed, so nobody can book a parcel yet.",
        ],
      },
    ],
  },
  {
    slug: "ise",
    before: "Trust travels by word of mouth.",
    after: "Someone has met them, face to face.",
    name: "Ișę",
    did: "Na our guy má fò.",
    line: "Everyone “knows a guy”. Ișę goes and meets them first. Before anyone can take a job, a person checks who they are and where they work, face to face.",
    role: "Founder, with a small team",
    status: "In build",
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
          "In Lagos and Ibadan, people usually find a plumber, an electrician or a cleaner through someone they know. A good worker can spend years earning trust, but that reputation is hard to take to new customers.",
        ],
      },
      {
        title: "The idea",
        body: [
          "Ișę means “work” in Yoruba. It gives that trust a home online. The site reads in Nigerian Pidgin or English, and switches between the customer and worker versions.",
        ],
      },
      {
        title: "Where it's at",
        body: [
          "There's an API for accounts, location and notifications, a web app in progress and a marketing site. Jobs and secure payments are planned, but not built yet.",
        ],
      },
    ],
  },
  {
    slug: "remote-dev-kit",
    before: "An afternoon of Docker, DNS and certificates.",
    after: "One command and a link.",
    name: "Remote Dev Kit",
    did: "“It works on my laptop.” Great. Now send the link.",
    line: "A VS Code extension and command-line tool for running projects on your own server. Connect once. After that, one command puts it online.",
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
        body: ["Putting a side project online meant an afternoon of Docker, DNS and certificates before anyone could click a link."],
      },
      {
        title: "The fix",
        body: [
          "Point it at any project with a Dockerfile. It builds the image on your server and serves it at its own address with a real certificate. Nothing is built locally, and your source stays on your machine.",
          "Watch mode sends each edit to the running container, so the dev server reloads as you type.",
        ],
      },
      {
        title: "The part nobody sees",
        body: [
          "One config file per project drives both the extension and the command line. Stop keeps your database. Destroy wipes it, and tells you so before it does.",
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
    line: "Short lessons and games about staying safe online. It's someone else's product with a bigger team, and the course backend is my patch.",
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
          "Honeybyte helps people recognise suspicious messages, protect their accounts and pause before they trust a link, one short lesson at a time.",
        ],
      },
      {
        title: "My part of it",
        body: [
          "The Django services behind the courses, along with production setup. Not the owner, not the lead: one engineer on the team. It's on this list because working well inside someone else's codebase is a skill too.",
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
    line: "The layer that puts customers' apps on their own web addresses",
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
    line: "Backend for shopping, rides, deliveries, hotels and payments, behind one gateway",
    did: "Five businesses walk up to one door. It knows them all.",
    part: "The backend. The app people see was built by someone else",
    stack: ["TypeScript", "Express", "Postgres", "Redis", "BullMQ"],
    before: "One big system, everything leaning on everything.",
    after: "Separate services, moved one at a time without the app noticing.",
    steps: ["The app asks for a ride, a room or a refund.", "It always knocks on the same door.", "The gateway finds the service that can help.", "If one service is down, the others carry on."],
  },
  {
    slug: "mintro", name: "Mintro", print: true, whose: "Contract",
    line: "Shows contractors which jobs actually make money",
    did: "Busy isn't the same as making money.",
    part: "Backend, and the AI that sorts the transactions",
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
    line: "Discord bot and a fast Rust engine for NFT launches",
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
    line: "One email API in front of six providers. When one goes down, the next picks it up",
    did: "An email provider goes down. Nobody notices.",
    part: "All of it",
    stack: ["Go", "Ruby on Rails", "Next.js", "Postgres", "Redis"],
    before: "One provider, and a bad day when it's having one.",
    after: "Six providers, taking over from each other.",
    steps: ["Your app asks for one email to be sent.", "The first provider is having a bad day.", "The next one picks it up.", "If the email itself is the problem, it stops and says so."],
    link: { label: "See the code", href: "https://github.com/courierX-dev/courierx" },
  },
  {
    slug: "nullapt", name: "nullApt", print: true, whose: "Mine, open source",
    line: "A package manager for AI skills: signed, sandboxed, works offline",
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
    line: "Short links with previews you design, or let AI draft for you",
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
    slug: "collabo", name: "Collabo", print: true, whose: "Mine, MVP",
    line: "Buy together: split the delivery fee, the bulk deal or the subscription",
    did: "Split anything. Save everything.",
    part: "Product, design and build",
    stack: ["React Native", "Expo", "Next.js", "TypeScript"],
    before: "A full cart. Then the delivery fee shows up.",
    after: "Split it with people nearby, and everybody pays less.",
    steps: ["Find something other people want too.", "Join a collab, or start one.", "Everybody puts in their share.", "Same thing, smaller bill."],
    link: { label: "See Collabo", href: "https://collabo-rust.vercel.app" },
    brand: "#8B1CF6", phone: collaboPhone,
    shot: { src: collabo, alt: "Collabo home page: Ship together, save individually" },
    note: "The people and prices here are made up.",
  },
];

/** cut from an imaginary newspaper; short points only */
export const clippings: { title: string; body: string }[] = [
  { title: "First, who is it for?", body: "Before any code, we settle who needs this, what it has to do, and what can wait." },
  { title: "Then, the build", body: "Technical calls get made early and explained in plain words, by someone still writing the code." },
  { title: "Then, launch day", body: "Some of these products are my own, so I know what it's like to be the one waiting for it." },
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
    answer: "That's my hand up, as a product engineer or a technical lead. What matters to me is whether the thing works for the people using it. Joining a team suits me as much as starting one.",
    proof: "At Shipper I was one of several engineers, and built the part that puts customers' apps on their own domains.",
    cta: "Ask me about a role",
    subject: "A role you might like",
  },
  {
    id: "lead",
    ask: "I need someone to lead the build",
    gesture: "one",
    answer: "Together we decide what gets built first and what can wait. You get the technical calls in plain words, from a lead who is still building.",
    proof: "It's happening now on Ișę, with a small team.",
    proofLink: { label: "See Ișę", href: "/work/ise" },
    cta: "Tell me about the build",
    subject: "I need a technical lead",
  },
  {
    id: "idea",
    ask: "I have an idea and nothing else",
    gesture: "pinch",
    answer: "That's enough to start. We find the one thing it has to do, bring that to life, and let real people use it before adding a second thing.",
    proof: "Remote Dev Kit started as one annoyance. Now it's on the VS Code Marketplace.",
    proofLink: { label: "See Remote Dev Kit", href: "/work/remote-dev-kit" },
    cta: "Tell me the idea",
    subject: "I have an idea",
  },
  {
    id: "stuck",
    ask: "Mine is half-built and stuck",
    gesture: "fist",
    answer: "Send it over. You'll hear what's really in the way and what's worth keeping. Then we get it moving again, without starting over for the fun of it.",
    proof: "On GIGA I moved a live system to new services one at a time, without changing the apps that used it.",
    cta: "Send me the half",
    subject: "It's half-built",
  },
  {
    id: "nosy",
    ask: "I'm just being nosy",
    gesture: "shaka",
    answer: "Best reason to be here. Things get built in public here, so there's plenty to look at and nothing to sign up for.",
    proof: "The channel is where you can watch things get made.",
    proofLink: { label: "Watch on YouTube", href: "https://youtube.com/@wavedidwhat" },
    cta: "Say hi anyway",
    subject: "Just being nosy",
  },
];

/** opens WhatsApp with the first message already written */
export const chat = (message: string) =>
  `https://wa.me/${wave.whatsapp}?text=${encodeURIComponent(message)}`;

export const mail = (subject: string) =>
  `mailto:${wave.email}?subject=${encodeURIComponent(subject)}`;
