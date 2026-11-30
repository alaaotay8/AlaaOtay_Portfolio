const en = {
  a11y: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    external: 'opens in a new tab'
  },
  nav: {
    work: 'Work',
    cycle: 'Full cycle',
    services: 'Services',
    experience: 'Experience',
    contact: 'Contact',
    cv: 'CV',
    home: 'Home'
  },
  status: {
    open: 'Open to work',
    local: 'local',
    prod: 'Mitus AI in production',
    proof: 'Proof, measured against a baseline'
  },
  switcher: {
    label: 'I am here as',
    reset: 'Show everything'
  },
  section: {
    work: 'Work',
    cycle: 'Full cycle',
    services: 'Services',
    process: 'Process',
    story: 'Production',
    experience: 'Experience',
    faq: 'Questions',
    contact: 'Contact'
  },
  work: {
    readCase: 'Read the case study',
    more: 'More work',
    moreIntro: 'Smaller builds, earlier work and prototypes.',
    role: 'Role',
    stack: 'Stack',
    period: 'When'
  },
  cycle: {
    title: 'Architecture to production, one owner',
    intro:
      'Most projects stall at the hand-offs between designer, frontend, backend, data, AI and ops. I cover every stage myself, and each one links to proof.',
    proof: 'Proof'
  },
  services: {
    includes: 'Includes',
    timeline: 'Timeline',
    price: 'Price',
    priceFallback: 'Fixed quote after a free scoping call',
    proof: 'Proof',
    cta: 'Start with a scoping call'
  },
  process: {
    title: 'How a project runs',
    intro: 'Four stages, each with something you can read, click or keep.',
    artifact: 'You get'
  },
  story: {
    lesson: 'What changed'
  },
  experience: {
    title: 'Experience',
    education: 'Education',
    languages: 'Languages',
    certifications: 'Certifications',
    present: 'now',
    downloadCv: 'Download CV (PDF)',
    viewCv: 'CV as a page'
  },
  faq: {
    title: 'Questions people ask'
  },
  contact: {
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    or: 'or write here',
    reply: 'Reply within one working day',
    name: 'Name',
    namePh: 'Your name',
    emailLabel: 'Email',
    emailPh: "you{'@'}company.com",
    about: 'What is it about?',
    topics: {
      project: 'A project',
      role: 'A role',
      other: 'Something else'
    },
    message: 'Message',
    messagePh: 'The problem, the timeline, and a link if you have one.',
    send: 'Send message',
    sending: 'Sending',
    sent: 'Sent. I will reply within one working day.',
    error: 'That did not go through. Email me directly instead.',
    cooldown: 'Message sent recently. You can send another in {time}.',
    invalid: 'Please add your name, a valid email and a message.'
  },
  caseStudy: {
    back: 'All work',
    context: 'Context',
    role: 'My role',
    constraints: 'Constraints',
    architecture: 'Architecture',
    built: 'What I built',
    decisions: 'Decisions and trade-offs',
    reliability: 'Evals and reliability',
    results: 'Results',
    media: 'In the product',
    next: 'What I would do next',
    nextCase: 'Next case study',
    links: 'Links',
    notFound: 'This case study does not exist.',
    play: 'Play demo video',
    videoError: 'The video could not load.'
  },
  palette: {
    open: 'Search or jump',
    placeholder: 'Type a command or search',
    navigate: 'Go to',
    profiles: 'View as',
    cases: 'Case studies',
    settings: 'Settings',
    theme: 'Toggle light / dark',
    language: 'Passer en français',
    cv: 'Download CV',
    copyEmail: 'Copy email address',
    empty: 'No results',
    hint: 'Enter to select, Esc to close'
  },
  theme: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme'
  },
  lang: {
    label: 'Language',
    switch: 'Français'
  },
  cv: {
    title: 'CV',
    print: 'Print or save as PDF',
    pdf: 'Download PDF',
    summary: 'Summary',
    selected: 'Selected work',
    skills: 'Skills',
    contact: 'Contact'
  },
  notFound: {
    title: 'Nothing here.',
    body: 'The page moved or never existed.',
    home: 'Back to the start'
  },
  footer: {
    built: 'Designed and built by Alaa Otay with Vue 3, TypeScript and Tailwind. No trackers.',
    updated: 'Updated',
    top: 'Back to top'
  }
}

export default en
export type Messages = typeof en
