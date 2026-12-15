import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Thang",
  lastName: "Pham",
  name: `Thang Pham`,
  role: "Computer Science Student",
  avatar: "/images/avatar.jpg",
  email: "thanghpham1506@gmail.com",
  location: "America/New_York", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  city: "Malden, MA", // where I live; shown instead of the time zone's city
  languages: ["English", "Vietnamese"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Notes on what I'm building and learning</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Thang-H-Pham",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/thanghpham/",
    essential: true,
  },
  {
    name: "Resume",
    icon: "document",
    link: "/Thang_Pham_Resume.pdf",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent("Thang Pham's Portfolio")}`,
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio of ${person.name}, a Computer Science student at Wentworth building full-stack and AI-powered software`,
  photo: "/images/hero.png",
  headline: <>Building across the stack, from interfaces to servers</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">ApplyTrack</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/applytrack",
  },
  subline: (
    <>
      I'm {person.firstName}, a Computer Science student at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Wentworth
      </Text>{" "}
      and a web developer for the HackBoston hackathon site. I build full-stack apps and multithreaded
      servers, and next I'm bringing AI into the apps I build.
    </>
  ),
  availability: "Open to Summer 2027 internships & co-ops",
  ticker: [
    "Full-stack development",
    "Svelte & SvelteKit",
    "TypeScript",
    "Java",
    "Python",
    "Supabase & PostgreSQL",
    "Network programming",
    "Responsive design",
    "AI-assisted development",
  ],
  featuredSkills: ["Java", "TypeScript", "Python", "Svelte", "SQL", "Tailwind CSS"],
  contact: {
    title: "Let's build something together",
    description:
      "I'm looking for a Summer 2027 software engineering internship or co-op, and I'm always happy to talk about projects.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Certifications",
    linkLabel: "All certifications",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, a Computer Science student at Wentworth Institute of Technology in Boston`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I'm a Computer Science sophomore at Wentworth Institute of Technology (Class of 2029, GPA
        3.95), originally from Vietnam and now in Boston. I focus on software engineering and web
        development, and I'm looking for a Summer 2027 software engineering internship or co-op. I'm
        especially interested in how AI is changing the way we build software, and I'm always happy
        to talk with people who want to build things that matter.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "HackBoston",
        timeframe: "Nov 2025 – Present",
        role: "Web Developer",
        achievements: [
          <>
            Built 4 pages (Team, Sponsors, Tracks & Prizes, Privacy Policy) for the official
            HackBoston hackathon website using Svelte, TypeScript and Tailwind CSS, each merged
            through a GitHub pull request.
          </>,
          <>
            Turned Figma designs into responsive layouts for mobile and desktop, including a
            downloadable sponsorship prospectus and a shared page header component reused across
            pages.
          </>,
          <>
            Revised pages after code and design review from the tech team, refining layout, colors
            and typography to match the site's visual identity.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Wentworth Institute of Technology",
        description: (
          <>
            B.S. in Computer Science, Minor in Cybersecurity Management · Expected May 2029 · GPA
            3.95/4.0 · Dean's List (Fall 2025, Spring 2026). Coursework: Data Structures, Network
            Programming, Discrete Math, Linear Algebra, OOP, Computer Organization, Calculus I–II.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Languages",
        description: <>Java, TypeScript, JavaScript, Python and SQL.</>,
        tags: [
          { name: "Java", icon: "java" },
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "Python", icon: "python" },
          { name: "SQL", icon: "postgresql" },
        ],
        images: [],
      },
      {
        title: "Web Development",
        description: <>Svelte, Tailwind CSS, HTML, CSS, Vite and responsive design.</>,
        tags: [
          { name: "Svelte", icon: "svelte" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "HTML", icon: "html" },
          { name: "CSS", icon: "css" },
          { name: "Vite", icon: "vite" },
          { name: "Responsive Design", icon: "responsive" },
        ],
        images: [],
      },
      {
        title: "Core Competencies",
        description: (
          <>Data structures & algorithms, object-oriented programming, network programming and multithreading.</>
        ),
        tags: [
          { name: "Data Structures & Algorithms", icon: "dsa" },
          { name: "Object-Oriented Programming", icon: "oop" },
          { name: "Network Programming", icon: "network" },
          { name: "Multithreading", icon: "threads2" },
        ],
        images: [],
      },
      {
        title: "Tools & Technologies",
        description: <>Git, GitHub, Figma, Claude Code, Eclipse, Visual Studio Code, Wireshark and Linux/Ubuntu.</>,
        tags: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "Figma", icon: "figma" },
          { name: "Claude Code", icon: "claude" },
          { name: "Eclipse", icon: "eclipse" },
          { name: "Visual Studio Code", icon: "vscode" },
          { name: "Wireshark", icon: "wireshark" },
          { name: "Linux/Ubuntu", icon: "ubuntu" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about what I build and learn",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Software projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Certifications",
  title: `Certifications – ${person.name}`,
  description: `Certifications earned by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [
    {
      src: "/images/certifications/ai-fluency.png",
      alt: "AI Fluency: Framework & Foundations certificate",
      title: "AI Fluency: Framework & Foundations",
    },
    {
      src: "/images/certifications/python.png",
      alt: "freeCodeCamp Python certification",
      title: "Python (freeCodeCamp)",
    },
    {
      src: "/images/certifications/responsive-web-design.png",
      alt: "freeCodeCamp Responsive Web Design certification",
      title: "Responsive Web Design (freeCodeCamp)",
    },
  ],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
