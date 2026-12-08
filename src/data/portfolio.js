export const profile = {
  name: 'Withawat Phiraban',
  roles: ['Quality Assurance / Software Tester', 'Junior Software Developer'],
  headline:
    'I build full-stack web apps with React and Node.js, then test them across browsers, screen sizes, and the API layer.',
  bio: 'Bootcamp-trained full-stack developer with earlier work in front-end QC, graphic design, IT support, and shift management.',
  email: 'withawat1201@gmail.com',
  phone: '(+66) 84-229-9742',
  phoneHref: 'tel:+66842299742',
  location: 'Pathum Thani, Thailand',
  workPreference: 'Remote / Hybrid',
  workArea: 'Bangkok / Pathum Thani',
  salary: 'THB 20,000 – 25,000',
  cvHref: '/withawat-phiraban-cv.pdf',
  github: 'https://github.com/WithawatP',
  githubLabel: 'github.com/WithawatP',
  linkedin: 'https://www.linkedin.com/in/withawatp',
  linkedinLabel: 'linkedin.com/in/withawatp',
  heroRole: 'QA Tester · Junior Software Developer',
  statusShort: 'Open to work',
  statusLong: 'Open to work · Pathum Thani and Bangkok, remote or hybrid',
  contactLine:
    'Based in Pathum Thani, Thailand. Open to remote and hybrid roles across Bangkok and Pathum Thani.',
}

export const coreStack = [
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Tailwind CSS',
  'QA Testing',
]

export const quickContacts = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'mail',
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: profile.phoneHref,
    icon: 'phone',
  },
  {
    label: 'Location',
    value: profile.location,
    href: 'https://maps.google.com/?q=Pathum+Thani,Thailand',
    icon: 'mapPin',
  },
  {
    label: 'GitHub',
    value: profile.githubLabel,
    href: profile.github,
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    icon: 'linkedin',
  },
]

// The Featured projects section, in the order of its project keys. Every project has the same keys for what
// the page shows; Atelier De Flora keeps the fields the page no longer shows (type, stack, contributions...).
export const projects = [
  {
    id: 'manydokk',
    name: 'manydokk',
    context: 'Personal project',
    type: '3D bouquet-builder flower shop',
    summary:
      'I designed and ran this project with an AI coding agent: I wrote the spec, planned the work, set the UX and visual direction, and reviewed and tested every change before it shipped.',
    facts: [
      { label: 'Role', value: 'Product owner & QA' },
      { label: 'Type', value: '3D bouquet-builder flower shop' },
      { label: 'Built with', value: 'Claude Code' },
    ],
    links: [
      {
        label: 'Live demo',
        shortLabel: 'Live demo',
        href: 'https://manydokk.vercel.app',
        icon: 'globe',
      },
      {
        label: 'Code repository',
        shortLabel: 'Code',
        href: 'https://github.com/WithawatP/bloom-builder',
        icon: 'code',
      },
    ],
    buildTitle: 'What I did',
    buildRows: [
      {
        icon: 'clipboard',
        title: 'Spec & workflow',
        line: 'Wrote the spec and project rules, split work into GitHub issues, defined what “done” means for every task',
      },
      {
        icon: 'pen',
        title: 'UX & brand',
        line: 'Designed the 3D builder flow, the Cloud Cream theme, the name and logo',
      },
      {
        icon: 'cloudUp',
        title: 'Shipped to production',
        line: 'Deployed and debugged it on Vercel, MongoDB Atlas, Stripe (test mode) and Brevo',
      },
    ],
    techLine: ['Next.js', 'NestJS', 'MongoDB', 'react-three-fiber', 'Stripe'],
    testing: {
      title: 'How I tested',
      count: '188',
      countCaption: 'end-to-end tests run in full before every merge',
      notes: [
        {
          tag: 'Real devices',
          short: 'Reviewed every round on desktop and iPhone, with screenshots at each breakpoint.',
        },
        {
          tag: 'Before every merge',
          short: 'Ran the full end-to-end suite.',
        },
        {
          tag: 'Live site',
          short: 'Smoke-tested payments and email on the live site.',
        },
      ],
    },
  },
  {
    id: 'atelier',
    name: 'Atelier De Flora',
    context: 'JSD#13 Group Project',
    type: 'Full-stack e-commerce & custom bouquet web application',
    summary:
      'A full-stack storefront for ready-made and custom bouquets, built as a team. I owned authentication, the admin dashboard, and several core customer-facing interfaces.',
    facts: [
      { label: 'Role', value: 'Full-stack developer' },
      { label: 'Scope', value: 'Auth · Admin · Core UI' },
      { label: 'Build', value: 'MERN + Stripe + Gemini' },
    ],
    stack: [
      {
        label: 'Frontend',
        items: ['React 19', 'Vite', 'Tailwind CSS', 'Axios', 'React Router v7'],
      },
      {
        label: 'Backend',
        items: ['Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose'],
      },
      {
        label: 'Integrations',
        items: ['Stripe PromptPay QR', 'Google Gemini AI API'],
      },
    ],
    contributions: [
      {
        title: 'Authentication & security',
        body: 'Engineered end-to-end authentication workflows across /auth/login, /auth/register, /auth/refresh, and /auth/logout using JWT stored in httpOnly cookies and password hashing with bcrypt.',
      },
      {
        title: 'Admin dashboard & management',
        body: 'Developed back-office modules for product catalog CRUD operations, order management, and administrative tracking.',
      },
      {
        title: 'Core UI components',
        body: 'Built key user interfaces including navigation, the product catalog, featured items, and purchase history pages.',
      },
    ],
    links: [
      {
        label: 'Live demo',
        shortLabel: 'Live demo',
        href: 'https://jsd-13-group-project2-mc-kraken-spr.vercel.app',
        icon: 'globe',
      },
      {
        label: 'Frontend repository',
        shortLabel: 'Frontend',
        href: 'https://github.com/JittrinP/JSD13_Group_Project2_McKraken_sprint2',
        icon: 'code',
      },
      {
        label: 'Backend repository',
        shortLabel: 'Backend',
        href: 'https://github.com/JittrinP/McKraken_sprint3_Backend',
        icon: 'server',
      },
      {
        label: 'Presentation deck',
        shortLabel: 'Deck',
        href: 'https://gp-02-data-system.vercel.app',
        icon: 'monitor',
      },
    ],
    buildTitle: 'What I built',
    buildRows: [
      {
        icon: 'lock',
        title: 'Authentication',
        line: 'Login, register, refresh token, password reset',
      },
      {
        icon: 'dashboard',
        title: 'Admin dashboard',
        line: 'Product catalog CRUD, order management, administrative tracking',
      },
      {
        icon: 'bag',
        title: 'Customer-facing UI',
        line: 'Navigation, product catalog, featured items, purchase history',
      },
    ],
    techLine: ['React 19', 'Vite', 'Tailwind', 'Node', 'Express', 'MongoDB', 'Stripe', 'Gemini'],
    testing: {
      title: 'How I tested',
      method:
        'Manual API testing in Postman: I sent requests one endpoint at a time and checked the status code and response myself.',
      count: '14',
      requestLabel: 'requests in one Postman collection, grouped in 2 folders',
      countCaption: 'manual API requests in one Postman collection, grouped into Auth and Products',
      folders: [
        {
          label: 'Auth',
          items: [
            'Login',
            'Admin login',
            'Register',
            'Logout',
            'Refresh token',
            'Forget password',
            'Reset password',
            'Edit password',
            'Get data',
            'Get admin data',
          ],
        },
        {
          label: 'Products',
          items: ['Get', 'Add', 'Update', 'Delete'],
        },
      ],
      bugsTitle: 'Bugs I found and fixed',
      notes: [
        {
          label: 'Bug 1',
          symptom: "The userId was sent in the URL, so anyone could view another user's data.",
          cause: 'The server trusted the userId coming from the client.',
          fix: 'Read the userId from the JWT instead (req.user.userId).',
          tag: 'Bug · Access control',
          short: "userId sent in the URL let anyone read another user's data. Fixed by reading it from the JWT.",
        },
        {
          label: 'Bug 2',
          symptom: 'The token expired after 15 minutes, and plain fetch calls then broke.',
          cause: 'The client had no mechanism to renew the token.',
          fix: 'Moved to an axios instance with a refresh-token interceptor.',
          tag: 'Bug · Session expiry',
          short: 'Tokens expired after 15 minutes and plain fetch calls broke. Fixed with an axios refresh-token interceptor.',
        },
      ],
    },
  },
]

export const experiences = [
  {
    company: 'Generation Thailand',
    period: 'July 2026 – October 2026',
    role: 'Junior Software Developer Student',
    highlights: [
      'Completed an intensive 4-month software engineering bootcamp focusing on MERN Stack, Agile methodologies, Git/GitHub collaborative workflows, and team-based software delivery.',
    ],
    tags: ['MERN', 'Agile', 'Git / GitHub'],
  },
  {
    company: 'PH Capital Company Limited',
    period: 'June 2023 – September 2024',
    role: 'Shift Manager',
    highlights: [
      'Rotated as one of three shift managers at a restaurant and built the schedule for a team of 5.',
      'Ran inventory control through festival-day peaks, including a weekly Monday stock count to the gram.',
      'Resolved wrong orders on the spot without stalling the line and trained staff on first-line fixes. No complaint reports reached me in this role.',
    ],
    tags: ['Operations', 'Inventory control', 'Team coaching'],
  },
  {
    company: 'Versatile Haus',
    period: 'March 2023 – May 2023',
    role: 'Front-End Developer & Quality Control (QC)',
    highlights: [
      'Developed responsive front-end templates.',
      "Tested 20 of the company's client-facing templates in Chrome, Edge, and Brave, mostly through DevTools, before handoff; most defects were responsive-layout issues.",
    ],
    tags: ['Front-end', 'QC', 'Responsive testing'],
  },
  {
    company: 'Versatile Haus',
    period: 'March 2021 – September 2021',
    role: 'Graphic Design Intern',
    highlights: [
      'Designed web layouts, banners, and digital marketing assets for e-commerce clients using Adobe Illustrator, applying core UI/UX visual hierarchy principles.',
    ],
    tags: ['Adobe Illustrator', 'UI/UX', 'E-commerce'],
  },
  {
    company: 'Topview Point Co., Ltd.',
    period: 'October 2019 – February 2020',
    role: 'IT Support Intern',
    highlights: [
      'Looked after 80+ machines at an IT outsourcing company serving offices and schools: diagnosed faults, repaired and upgraded units, and sent them back out.',
      'Carried out on-site installations at customer offices and homes.',
    ],
    tags: ['IT support', 'Hardware', 'Troubleshooting'],
  },
]

export const skillGroups = [
  {
    title: 'Programming & Web Development',
    summary: 'Languages, frameworks, and data tools used to ship full-stack work.',
    groups: [
      {
        label: 'Languages',
        items: ['JavaScript (ES6+)', 'HTML5', 'CSS3'],
      },
      {
        label: 'Frameworks',
        items: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'REST APIs'],
      },
      {
        label: 'Tools & Data',
        items: ['MongoDB', 'PostgreSQL', 'Git', 'GitHub', 'Vite'],
      },
    ],
  },
  {
    title: 'Quality Assurance & Testing',
    summary: 'Used on interfaces, on APIs through Postman, and across Chrome, Edge, and Brave.',
    items: [
      'Manual Testing',
      'Exploratory Testing',
      'Responsive Testing',
      'Visual Debugging',
      'Postman API Testing',
    ],
  },
  {
    title: 'Design & UI/UX',
    summary: 'Web layouts, banners, and marketing assets for e-commerce clients.',
    items: ['Visual Hierarchy', 'Responsive Web Layouts', 'Adobe Illustrator'],
  },
  {
    title: 'Soft Skills & Management',
    summary: 'From running restaurant shifts as one of three shift managers and training staff.',
    items: [
      'Problem-Solving',
      'Team Leadership',
      'Communication',
    ],
  },
]

// Text that lived in the components, in the order the page shows it. portfolio.th.js has the same keys.
export const ui = {
  nav: { home: 'Home', project: 'Projects', experience: 'Experience', work: 'Work', skills: 'Skills', contact: 'Contact' },
  primaryNav: 'Primary',
  sectionNav: 'Section navigation',
  backToTop: `WP ${profile.name}, back to top`,
  darkTheme: 'Dark theme',
  // The link to the other language: its label is in that language.
  language: { label: 'ไทย', name: 'ภาษาไทย', href: '/th/', lang: 'th' },
  hero: { downloadCv: 'Download CV', viewProject: 'View projects' },
  featured: {
    eyebrow: 'Featured projects',
    projectsLabel: 'Project',
    views: { build: 'Build', test: 'Test' },
    viewsLabel: 'Project view',
    // The screen is the clip's play and pause button; the description is read with it.
    clip: {
      pause: 'Pause clip',
      play: 'Play clip',
      description: {
        manydokk: 'Screen recording of the manydokk 3D bouquet builder',
        atelier: 'Screen recording of the Atelier De Flora storefront',
      },
    },
  },
  experience: {
    title: 'Work experience',
    intro:
      'A career that moved from IT support and design through operations to full-stack development and quality-focused front-end work.',
    years: '2019 – 2026',
  },
  skills: {
    title: 'Technical skills',
    intro:
      'The tools and methods I have used to build, test, and design web applications, plus the people skills from running restaurant shifts.',
    tabs: {
      dev: { label: 'Development', short: 'Dev' },
      qa: { label: 'QA & Testing', short: 'QA' },
      design: { label: 'Design', short: 'Design' },
      soft: { label: 'Soft skills', short: 'Soft' },
    },
    tabsLabel: 'Skill group',
    countLabel: 'Skills in group',
  },
  contact: {
    title: 'Contact',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    copyFailed: 'Copy failed',
    sendEmail: 'Send email',
    downloadCv: 'Download CV',
    call: 'Call',
    cv: 'CV',
  },
  footer: { builtWith: 'Built with React and Tailwind CSS' },
}
