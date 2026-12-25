/**
 * Everything the site says. Facts here match the repo audit; if a project's status changes, this is the file to edit.
 */
import type { StaticImageData } from "next/image";
import type { Gesture } from "@/components/wave/Hand";
// imported, not linked, so each screen comes with a tiny blurred copy to show while it loads
import relayhelp from "@/public/work/relayhelp.jpg";
import relayhelpPhone from "@/public/work/relayhelp-phone.jpg";
import honeybyte from "@/public/work/honeybyte.jpg";
import honeybytePhone from "@/public/work/honeybyte-phone.jpg";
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
  shot?: { src: StaticImageData; alt: string };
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
    slug: "courierx",
    before: "One provider fails and your sign-in codes stop.",
    after: "The next provider picks it up.",
    name: "CourierX",
    did: "One email provider goes down. Five more are waiting.",
    line: "One email API in front of six providers. When one fails, it tries the next, and it knows when not to.",
    role: "Product engineer",
    status: "Built",
    stack: ["Go", "Ruby on Rails", "Next.js", "Postgres", "Redis"],
    icon: "/icons/courierx.svg",
    brand: "#1F6FEB",
    count: "two",
    story: [
      {
        title: "What was wrong",
        body: [
          "When your email provider goes down, sign-in codes and receipts stop arriving. Often the first people to notice are your users.",
        ],
      },
      {
        title: "The fix",
        body: [
          "CourierX puts one API in front of SendGrid, Mailgun, Amazon SES, Postmark, Resend and plain SMTP, and tries them in the order you choose.",
        ],
      },
      {
        title: "The part nobody sees",
        body: [
          "The hard bit is knowing when not to switch. A timeout, a rate limit or a broken key means try the next one. A bad address means stop, because another provider would reject it too. Errors are sorted by cause, so that's a decision and not a blind retry.",
        ],
      },
    ],
  },
  {
    slug: "ise",
    before: "Trust travels by word of mouth.",
    after: "Someone has met them, face to face.",
    name: "Ișę",
    did: "Everyone “knows a guy”. Ișę goes and meets them first.",
    line: "Ișę means “work” in Yoruba. Before anyone can take a job, a person checks who they are and where they work, face to face.",
    role: "Founder, with a small team",
    status: "In build",
    stack: ["NestJS", "Drizzle", "Postgres", "BullMQ", "Next.js"],
    icon: "/icons/ise.svg",
    brand: "#EE1E25",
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
          "Giving that trust a home online. The site reads in Nigerian Pidgin or English, and switches between the customer and worker versions.",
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

/** also did: one line each, honest about whose it was. `print` is optional: an old print that puns on the name */
export const also: { name: string; print?: string; line: string; whose: string; href?: string }[] = [
  { name: "Shipper", print: "shipper", line: "The layer that puts customers' apps on their own web addresses", whose: "Contract, larger team", href: "https://shipper.now" },
  { name: "GIGA", print: "giga", line: "Backend for shopping, rides, deliveries, hotels and payments, behind one gateway", whose: "Contract" },
  { name: "Mintro", print: "mintro", line: "Shows contractors which jobs actually make money", whose: "Contract", href: "https://mintro-pi.vercel.app" },
  { name: "Bean Studio", print: "bean", line: "Discord bot and a fast Rust engine for NFT launches", whose: "Contract", href: "https://beanstudio.xyz" },
  { name: "nullApt", print: "nullapt", line: "A package manager for AI skills: signed, sandboxed, works offline", whose: "Mine, open source", href: "https://github.com/nullapt/nullapt" },
  { name: "Peeksy", print: "peeksy", line: "Short links with previews you design", whose: "Mine" },
  { name: "Tiximo", print: "tiximo", line: "A chat bot that finds concerts and parties near you", whose: "Mine" },
  { name: "Collabo", print: "collabo", line: "Where creatives find each other and make things together", whose: "Mine, MVP" },
  { name: "HQ", print: "hq", line: "The app that runs everything else on this page", whose: "Mine, daily use" },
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
