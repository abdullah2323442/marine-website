/** Interface strings (navigation, buttons, states). Page body copy lives in src/data and src/content. */
export const en = {
  skip: "Skip to content",
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    industries: "Industries",
    projects: "Projects",
    gallery: "Gallery",
    safety: "Quality and safety",
    insights: "Insights",
    careers: "Careers",
    contact: "Contact",
    quote: "Quote",
    more: "More",
    main: "Main",
    tabs: "App navigation",
    allServices: "All services",
    back: "Back",
  },
  cta: {
    quote: "Get a quote",
    services: "Our services",
    call: "Call",
    whatsapp: "WhatsApp",
    callEmergency: "Call the emergency line",
    readStory: "Read our story",
    viewGallery: "View full gallery",
    allProjects: "All projects",
    allInsights: "All insights",
  },
  theme: { label: "Theme", light: "Light", dark: "Dark", system: "Match device" },
  language: "Language",
  menu: { open: "Open menu", close: "Close menu" },
  sheet: { more: "More", close: "Close" },
  install: {
    title: "Add to your home screen",
    text: "Open the site like an app, with quick access to quotes and the emergency line.",
    accept: "Install",
    dismiss: "Not now",
  },
  toTop: "Back to top",
  offline: "You are offline. Showing saved pages.",
} as const;

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Strings = Widen<typeof en>;
