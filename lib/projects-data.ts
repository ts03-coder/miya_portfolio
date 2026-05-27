export interface Project {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  status: "active" | "completed" | "archived";
  language: string;
  languageColor: string;
  technologies: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  startDate: string;
  endDate?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "next-portfolio",
    name: "next-portfolio",
    description: "My personal portfolio built with Next.js, TypeScript, and Tailwind CSS",
    longDescription: `A modern, responsive portfolio website showcasing my work and skills. Built with the latest web technologies for optimal performance and user experience.

The project features a dark theme inspired by GitHub's design language, with smooth animations and transitions. It includes sections for projects, blog posts, and a detailed about page.

Key highlights include:
- Server-side rendering for SEO optimization
- Dynamic routing for blog posts and projects
- Responsive design that works on all devices
- Accessibility-first approach with proper ARIA labels
- Optimized images and lazy loading`,
    status: "active",
    language: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    features: [
      "Dark mode support",
      "Blog with MDX",
      "Project showcase",
      "Contact form",
      "SEO optimized",
    ],
    demoUrl: "https://PrimMiya.io",
    githubUrl: "https://github.com/PrimMiya/next-portfolio",
    startDate: "2024-01-15",
  },
  {
    slug: "react-hooks-collection",
    name: "react-hooks-collection",
    description: "A collection of useful custom React hooks for everyday development",
    longDescription: `A comprehensive library of battle-tested React hooks that solve common problems in React applications.

Each hook is fully typed with TypeScript, thoroughly tested, and documented with examples. The library follows React best practices and is tree-shakeable for optimal bundle size.

Popular hooks include:
- useLocalStorage - Persist state in localStorage
- useDebounce - Debounce rapidly changing values
- useMediaQuery - Responsive design hooks
- useFetch - Data fetching with caching
- useClickOutside - Detect clicks outside elements`,
    status: "active",
    language: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["React", "TypeScript", "Jest", "npm"],
    features: [
      "20+ custom hooks",
      "Full TypeScript support",
      "100% test coverage",
      "Tree-shakeable",
      "Zero dependencies",
    ],
    githubUrl: "https://github.com/PrimMiya/react-hooks-collection",
    startDate: "2023-06-10",
  },
  {
    slug: "api-toolkit",
    name: "api-toolkit",
    description: "Lightweight REST API utilities for Node.js applications",
    longDescription: `A minimal yet powerful toolkit for building REST APIs in Node.js. Designed to work with Express, Fastify, or any HTTP framework.

Features include request validation, error handling, rate limiting, and logging - all with zero configuration required but fully customizable.

The toolkit emphasizes developer experience with clear error messages, helpful debugging tools, and comprehensive documentation.`,
    status: "completed",
    language: "JavaScript",
    languageColor: "#f1e05a",
    technologies: ["Node.js", "Express", "Zod", "Winston"],
    features: [
      "Request validation",
      "Error handling",
      "Rate limiting",
      "Logging middleware",
      "TypeScript definitions",
    ],
    githubUrl: "https://github.com/PrimMiya/api-toolkit",
    startDate: "2023-03-20",
    endDate: "2023-08-15",
  },
  {
    slug: "ui-components",
    name: "ui-components",
    description: "Beautiful, accessible UI components built with React and Tailwind",
    longDescription: `A component library focused on accessibility and customization. Every component follows WAI-ARIA guidelines and works with screen readers.

Built on Radix UI primitives with Tailwind CSS for styling. Components are headless by default but come with beautiful default styles that can be easily customized.

The library includes:
- Form components (Input, Select, Checkbox, Radio)
- Feedback components (Toast, Alert, Modal)
- Navigation components (Tabs, Breadcrumb, Menu)
- Data display (Table, Card, Avatar)`,
    status: "active",
    language: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["React", "Tailwind CSS", "Radix UI", "Storybook"],
    features: [
      "30+ components",
      "Fully accessible",
      "Dark mode",
      "Storybook docs",
      "Copy-paste ready",
    ],
    demoUrl: "https://ui.PrimMiya.io",
    githubUrl: "https://github.com/PrimMiya/ui-components",
    startDate: "2023-09-01",
  },
  {
    slug: "cli-tools",
    name: "cli-tools",
    description: "Command line utilities to boost developer productivity",
    longDescription: `A suite of CLI tools designed to automate repetitive tasks and improve developer workflow.

Written in Go for fast execution and easy distribution. Each tool is standalone and can be installed individually or as a complete suite.

Tools include:
- scaffold - Generate project boilerplate
- rename - Batch rename files with patterns
- env - Manage environment variables
- deploy - Simple deployment scripts`,
    status: "active",
    language: "Go",
    languageColor: "#00ADD8",
    technologies: ["Go", "Cobra", "Viper", "GitHub Actions"],
    features: [
      "Fast execution",
      "Cross-platform",
      "Auto-updates",
      "Shell completions",
      "Colorful output",
    ],
    githubUrl: "https://github.com/PrimMiya/cli-tools",
    startDate: "2024-02-01",
  },
  {
    slug: "algo-visualizer",
    name: "algo-visualizer",
    description: "Interactive visualizations for common algorithms and data structures",
    longDescription: `An educational tool for understanding algorithms through visual representation. Watch sorting algorithms in action, trace through graph traversals, and experiment with data structures.

Perfect for students learning computer science fundamentals or developers refreshing their knowledge. Each algorithm includes:
- Step-by-step visualization
- Time and space complexity
- Code implementation
- Interactive controls`,
    status: "completed",
    language: "JavaScript",
    languageColor: "#f1e05a",
    technologies: ["React", "D3.js", "Framer Motion", "Vercel"],
    features: [
      "15+ algorithms",
      "Interactive controls",
      "Speed adjustment",
      "Code view",
      "Mobile friendly",
    ],
    demoUrl: "https://algo.PrimMiya.io",
    githubUrl: "https://github.com/PrimMiya/algo-visualizer",
    startDate: "2022-11-10",
    endDate: "2023-02-28",
  },
  {
    slug: "markdown-editor",
    name: "markdown-editor",
    description: "A minimal, distraction-free markdown editor for focused writing",
    longDescription: `A clean, focused writing environment for markdown content. Features live preview, syntax highlighting, and export options.

Designed for writers and developers who want a simple tool without the bloat of full-featured editors. Supports GitHub Flavored Markdown and common extensions.`,
    status: "archived",
    language: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["React", "CodeMirror", "Marked", "Electron"],
    features: [
      "Live preview",
      "Syntax highlighting",
      "Export to PDF/HTML",
      "Custom themes",
      "Keyboard shortcuts",
    ],
    githubUrl: "https://github.com/PrimMiya/markdown-editor",
    startDate: "2022-05-01",
    endDate: "2022-09-30",
  },
  {
    slug: "weather-dashboard",
    name: "weather-dashboard",
    description: "A beautiful weather dashboard with forecasts and historical data",
    longDescription: `A weather application that displays current conditions, forecasts, and historical weather data for any location.

Features include location search, saved locations, weather alerts, and interactive charts showing temperature and precipitation trends.`,
    status: "completed",
    language: "TypeScript",
    languageColor: "#3178c6",
    technologies: ["Next.js", "OpenWeather API", "Chart.js", "Tailwind CSS"],
    features: [
      "7-day forecast",
      "Hourly breakdown",
      "Weather alerts",
      "Location search",
      "Historical data",
    ],
    demoUrl: "https://weather.PrimMiya.io",
    githubUrl: "https://github.com/PrimMiya/weather-dashboard",
    startDate: "2023-04-15",
    endDate: "2023-06-01",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
