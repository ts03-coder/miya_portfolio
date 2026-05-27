export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-modern-web-apps-with-nextjs",
    title: "Building Modern Web Apps with Next.js 16",
    excerpt: "A deep dive into the new features of Next.js 16 and how to leverage them for building production-ready applications.",
    date: "2026-05-20",
    readTime: "8 min read",
    tags: ["Next.js", "React", "Web Development"],
    content: `
## Introduction

Next.js 16 brings a host of new features that make building modern web applications easier than ever. In this post, we'll explore the key updates and how to use them effectively.

## Key Features

### Cache Components

The new \`use cache\` directive allows you to cache pages, components, and functions with automatic cache key generation:

\`\`\`tsx
'use cache'

export default async function Page() {
  const data = await fetchData()
  return <div>{data}</div>
}
\`\`\`

### Turbopack is Now Default

Turbopack is now the default bundler, offering significantly faster build times and hot module replacement.

### React 19.2 Support

Full support for React 19.2 features including \`useEffectEvent\` and the \`<Activity>\` component.

## Conclusion

Next.js 16 represents a major step forward in the React ecosystem. The combination of improved caching, faster builds, and new React features makes it an excellent choice for your next project.
    `,
  },
  {
    slug: "mastering-typescript-generics",
    title: "Mastering TypeScript Generics",
    excerpt: "Learn how to write flexible, reusable code with TypeScript generics through practical examples.",
    date: "2026-05-15",
    readTime: "12 min read",
    tags: ["TypeScript", "JavaScript", "Programming"],
    content: `
## What are Generics?

Generics allow you to write flexible, reusable functions and classes that work with any type while maintaining type safety.

## Basic Generic Functions

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}

const result = identity<string>("hello");
\`\`\`

## Generic Constraints

You can constrain generics to specific types:

\`\`\`typescript
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): void {
  console.log(arg.length);
}
\`\`\`

## Practical Examples

Generics are essential for building type-safe utility functions, API clients, and data structures.
    `,
  },
  {
    slug: "designing-accessible-interfaces",
    title: "Designing Accessible Web Interfaces",
    excerpt: "Best practices for creating web interfaces that are accessible to everyone, including users with disabilities.",
    date: "2026-05-10",
    readTime: "10 min read",
    tags: ["Accessibility", "UX", "Design"],
    content: `
## Why Accessibility Matters

Accessibility ensures that your web applications can be used by everyone, regardless of their abilities.

## Key Principles

### Semantic HTML

Use proper HTML elements for their intended purpose:

\`\`\`html
<nav>
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
\`\`\`

### ARIA Labels

When semantic HTML isn't enough, use ARIA attributes:

\`\`\`html
<button aria-label="Close menu">×</button>
\`\`\`

### Keyboard Navigation

Ensure all interactive elements are keyboard accessible.

## Testing

Use tools like axe and Lighthouse to audit your applications for accessibility issues.
    `,
  },
  {
    slug: "state-management-in-react",
    title: "Modern State Management in React",
    excerpt: "Comparing different state management solutions in React: Context, Zustand, Jotai, and more.",
    date: "2026-05-05",
    readTime: "15 min read",
    tags: ["React", "State Management", "JavaScript"],
    content: `
## The State of State Management

React offers many options for managing state. Let's compare the most popular solutions.

## React Context

Built-in solution for prop drilling, best for low-frequency updates:

\`\`\`tsx
const ThemeContext = createContext('light');
\`\`\`

## Zustand

Minimal, unopinionated state management:

\`\`\`typescript
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));
\`\`\`

## Jotai

Atomic state management with a minimal API.

## Conclusion

Choose based on your needs: Context for simple cases, Zustand for medium complexity, and specialized solutions for complex requirements.
    `,
  },
  {
    slug: "css-container-queries-guide",
    title: "A Complete Guide to CSS Container Queries",
    excerpt: "How container queries change responsive design and why you should start using them today.",
    date: "2026-04-28",
    readTime: "7 min read",
    tags: ["CSS", "Responsive Design", "Frontend"],
    content: `
## What are Container Queries?

Container queries allow elements to respond to their container's size, not just the viewport.

## Basic Syntax

\`\`\`css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
\`\`\`

## Use Cases

- Responsive components that work in any context
- Widget systems
- Design systems with reusable components

## Browser Support

Container queries are now supported in all major browsers.
    `,
  },
  {
    slug: "building-cli-tools-with-go",
    title: "Building CLI Tools with Go",
    excerpt: "A practical guide to building fast, cross-platform command-line tools using Go.",
    date: "2026-04-20",
    readTime: "11 min read",
    tags: ["Go", "CLI", "Development Tools"],
    content: `
## Why Go for CLI Tools?

Go compiles to a single binary, has excellent cross-platform support, and a robust standard library.

## Getting Started

\`\`\`go
package main

import (
    "fmt"
    "os"
)

func main() {
    if len(os.Args) < 2 {
        fmt.Println("Usage: mytool <command>")
        os.Exit(1)
    }
    
    command := os.Args[1]
    fmt.Printf("Running command: %s\\n", command)
}
\`\`\`

## Using Cobra

The Cobra library makes building complex CLIs easy:

\`\`\`go
var rootCmd = &cobra.Command{
    Use:   "myapp",
    Short: "My awesome CLI tool",
}
\`\`\`

## Distribution

Cross-compile for multiple platforms with a single command.
    `,
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
