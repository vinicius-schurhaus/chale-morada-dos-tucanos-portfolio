---
name: astro-best-practices
description: Review, write, and refactor Astro applications following established best practices. Use when identifying Astro anti-patterns, reviewing Astro components, optimizing rendering strategies, client-side hydration, content collections, asset loading, server-side logic, SEO, performance, or improving project architecture and maintainability.
---

# Astro Best Practices

Apply the following guidelines when writing, reviewing, or refactoring Astro applications.

## Core Principles

- Prefer static HTML and server-side execution over client-side JavaScript.
- Ship as little JavaScript to the browser as possible.
- Use native Astro features before introducing external dependencies.
- Prioritize performance, accessibility, simplicity, and maintainability.
- Follow existing project conventions and architecture.
- Choose rendering and hydration strategies based on actual requirements.
- Avoid unnecessary abstractions and premature optimizations.
- Respect the installed Astro version and deployment environment.

## Project Architecture

- Organize components, layouts, pages, assets, utilities, and content by responsibility.
- Use `src/pages` for file-based routing.
- Use reusable layouts for shared page structure and metadata.
- Keep page components focused on routing, data loading, and composition.
- Extract meaningful reusable components without over-fragmenting the application.
- Separate business logic from presentation logic.
- Keep server-only utilities separate from client-side modules.
- Store assets that require processing inside `src`.
- Use `public` for static assets that should be served without transformation.
- Follow existing import aliases and module organization.
- Avoid introducing architectural patterns that do not match the project's complexity.

## Rendering Strategies

- Prefer prerendering for pages that do not require per-request data.
- Use on-demand rendering only when required by authentication, sessions, cookies, or dynamic request-specific content.
- Opt individual routes into on-demand rendering with `export const prerender = false` when using static output.
- Use server islands with `server:defer` when only a small fragment requires request-specific rendering.
- Avoid rendering entire pages on demand when most of their content can be static.
- Consider the caching implications of personalized content.
- Distinguish build-time values from request-time values.
- Verify compatibility with the configured deployment adapter and runtime.
- Do not assume Node.js APIs are available in edge runtimes.

### Prefer

```astro
---
import UserMenu from "../components/UserMenu.astro";
---

<header>
  <nav>
    <a href="/">Home</a>
    <UserMenu server:defer />
  </nav>
</header>
```

Use a server island for personalized fragments instead of converting an otherwise static page to on-demand rendering.

## Components

- Prefer `.astro` components for static content, layouts, and server-rendered markup.
- Use UI framework components only when their capabilities are needed.
- Define component props using TypeScript.
- Keep component interfaces explicit and focused.
- Use slots for composition and flexible content.
- Avoid unnecessary wrapper elements.
- Keep component-specific styles scoped to their components.
- Avoid embedding large amounts of business logic inside component frontmatter.
- Do not assume Astro frontmatter executes in the browser.

### Prefer

```astro
---
interface Props {
  title: string;
  description?: string;
}

const { title, description } = Astro.props;
---

<article>
  <h2>{title}</h2>

  {description && <p>{description}</p>}

  <slot />
</article>
```

## Client Islands and Hydration

- Do not add `client:*` directives to components that do not require browser interactivity.
- Choose the least eager hydration strategy that satisfies the user experience.
- Use `client:load` for immediately necessary interactive components.
- Use `client:idle` for non-critical interactivity.
- Use `client:visible` for components that can hydrate when they enter the viewport.
- Use `client:media` for interactivity required only under specific media conditions.
- Use `client:only` only when server-side rendering is unsupported or inappropriate.
- Keep islands small and self-contained.
- Avoid hydrating entire pages or large component trees unnecessarily.
- Group interactive components that depend on shared framework context within the same island.
- Do not assume framework context or providers are shared across independent islands.
- Prefer native browser APIs or lightweight Astro scripts for simple interactions.

### Avoid

```astro
---
import ProductCard from "../components/ProductCard.tsx";
import Reviews from "../components/Reviews.tsx";
---

<ProductCard client:load />
<Reviews client:load />
```

### Prefer

```astro
---
import ProductCard from "../components/ProductCard.astro";
import Reviews from "../components/Reviews.tsx";
---

<ProductCard />
<Reviews client:visible />
```

Choose hydration directives according to actual interaction requirements, not solely to minimize JavaScript.

## Scripts and Client-Side Behavior

- Prefer Astro's processed `<script>` tags.
- Allow Astro to bundle, deduplicate, and process scripts as JavaScript modules.
- Avoid `is:inline` unless inline execution or unprocessed output is explicitly required.
- Use TypeScript in processed scripts when appropriate.
- Use dynamic `import()` to defer expensive dependencies.
- Prefer event delegation when handling repeated elements.
- Avoid unnecessary global variables and event listeners.
- Ensure scripts support multiple instances of the same component.
- Use custom elements when encapsulating reusable browser behavior is beneficial.
- Avoid introducing a UI framework for simple interactions.

### Prefer

```astro
<button type="button" data-copy="Example text">
  Copy
</button>

<script>
  document.addEventListener("click", async (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest<HTMLElement>("[data-copy]");

    if (!button?.dataset.copy) return;

    await navigator.clipboard.writeText(button.dataset.copy);
  });
</script>
```

## Client-Side Navigation

When using Astro's `<ClientRouter />`:

- Account for client-side navigation when initializing browser behavior.
- Use `astro:page-load` for setup logic that must run after navigation.
- Make initialization logic idempotent.
- Avoid registering duplicate event listeners after navigation.
- Clean up observers, timers, and third-party instances when necessary.
- Preserve accessibility and focus behavior during navigation.
- Ensure theme initialization remains consistent across page transitions.
- Do not assume `DOMContentLoaded` runs after every client-side navigation.

### Prefer

```astro
<script>
  function initialize() {
    // Initialize behavior for the current page.
  }

  document.addEventListener("astro:page-load", initialize);
</script>
```

## Images and Assets

- Prefer `<Image />` and `<Picture />` from `astro:assets` when image optimization is appropriate.
- Import local images so Astro can determine their intrinsic dimensions.
- Configure authorized remote image sources when optimization is required.
- Provide meaningful alternative text for informative images.
- Use `alt=""` for purely decorative images.
- Reserve image layout space to prevent cumulative layout shifts.
- Generate responsive image sizes when beneficial.
- Use appropriate image formats and compression.
- Do not lazy-load the Largest Contentful Paint (LCP) image.
- Prioritize critical images with appropriate loading and fetch priority attributes.
- Lazy-load non-critical, offscreen images.
- Prefer lightweight placeholders that do not require unnecessary client-side JavaScript.
- Avoid bypassing Astro's asset pipeline without justification.

### Prefer

```astro
---
import { Image } from "astro:assets";
import hero from "../assets/hero.jpg";
---

<Image
  src={hero}
  alt="Product interface preview"
  loading="eager"
  fetchpriority="high"
/>
```

## Content Collections

- Prefer content collections for structured content such as Markdown, MDX, JSON, and CMS data.
- Use collection loaders appropriate to the installed Astro version.
- Define schemas for structured content in `src/content.config.ts`.
- Use Zod schemas to validate and normalize collection data.
- Use schema transformations, preprocessing, and refinements when appropriate.
- Centralize content normalization instead of duplicating it across pages.
- Use `reference()` to represent relationships between collections.
- Use collection APIs instead of manually parsing content files.
- Handle missing or invalid collection entries explicitly.
- Use `getStaticPaths()` when generating static routes from dynamic route parameters.
- Preserve Astro's asset processing when transforming rendered Markdown or MDX.
- Avoid duplicating content metadata across collections and components.

### Prefer

```ts
import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/posts",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    author: reference("authors"),
    draft: z.boolean().default(false),
  }),
});

const authors = defineCollection({
  loader: glob({
    pattern: "**/*.json",
    base: "./src/content/authors",
  }),
  schema: z.object({
    name: z.string(),
  }),
});

export const collections = { posts, authors };
```

## Routing and Layouts

- Follow Astro's file-based routing conventions.
- Use dynamic routes for reusable page templates.
- Use `getStaticPaths()` for prerendered dynamic routes.
- Validate route parameters before using them.
- Handle missing resources with appropriate HTTP status codes.
- Use redirects when resources have permanently or temporarily moved.
- Centralize shared page structure in layouts.
- Centralize common metadata and SEO defaults in reusable components or layouts.
- Avoid duplicating document structure across pages.
- Avoid placing unrelated business logic inside route files.

## Server-Side Logic and Middleware

- Use middleware for cross-cutting request concerns.
- Centralize authentication, authorization, redirects, and shared response headers when appropriate.
- Use `Astro.locals` to expose request-scoped data to pages and components.
- Define types for shared local data.
- Avoid repeatedly resolving the same request-specific data.
- Extract reusable server-side operations into dedicated modules.
- Keep middleware focused and avoid unnecessary operations on every request.
- Handle expected server errors explicitly.
- Ensure middleware behavior matches the route's rendering strategy.
- Do not rely on build-time middleware execution for request-time authentication.
- Do not store request-specific user data in shared module-level variables.

## Environment Variables and Security

- Use `astro:env` for typed and validated environment variables when supported.
- Distinguish public configuration from server-only secrets.
- Never expose server credentials, private tokens, or sensitive configuration to client-side code.
- Treat `PUBLIC_*` environment variables as publicly accessible.
- Validate untrusted input on the server.
- Enforce authorization within server-side operations and protected endpoints.
- Avoid trusting client-side validation or hidden interface elements as security boundaries.
- Avoid rendering untrusted HTML through `set:html`.
- Sanitize untrusted HTML when raw HTML rendering is necessary.
- Avoid exposing sensitive data through hydrated component props.
- Avoid caching personalized responses in shared public caches.
- Follow the project's existing security and session management conventions.

## Styling and Theming

- Prefer scoped `<style>` blocks for component-specific styles.
- Use `is:global` or global stylesheets only for intentionally shared styles.
- Use `:global()` selectively when targeting elements outside the component's scope.
- Avoid unnecessary global style leakage.
- Reuse existing design tokens, CSS custom properties, and shared utilities.
- Respect the user's `prefers-color-scheme` preference.
- Use the `color-scheme` property to align native browser controls with the active theme.
- Initialize persisted themes before the first paint when necessary.
- Keep theme behavior consistent across client-side navigation.
- Avoid introducing CSS frameworks solely to solve isolated styling problems.
- Follow established CSS best practices.

### Prefer

```astro
<article class="card">
  <slot />
</article>

<style>
  .card {
    padding: var(--spacing-md);
    background: var(--color-surface);
    border-radius: var(--radius-md);
  }
</style>
```

## SEO and Metadata

- Configure `site` with the production site URL.
- Provide a unique and descriptive title for each indexable page.
- Provide meaningful page-specific meta descriptions.
- Generate canonical URLs consistently.
- Generate sitemaps for public, indexable routes when appropriate.
- Reference the sitemap from `robots.txt`.
- Exclude private or non-indexable routes from sitemap generation.
- Provide Open Graph and social card metadata when relevant.
- Use absolute URLs for social sharing images.
- Centralize common metadata without preventing page-specific overrides.
- Use semantic HTML and a logical heading hierarchy.
- Prefer a single primary page heading.
- Ensure essential content is available in the rendered HTML.
- Avoid duplicate or conflicting metadata.

## Performance

- Minimize client-side JavaScript and unnecessary hydration.
- Prefer static generation when request-time rendering is not required.
- Defer non-critical scripts and dependencies.
- Avoid loading large libraries for simple interactions.
- Optimize images, fonts, and other static assets.
- Prevent unnecessary layout shifts.
- Prioritize resources required for initial rendering.
- Avoid redundant data fetching across components.
- Avoid sequential data requests when independent operations can run concurrently.
- Consider build-time performance for large content collections.
- Use caching strategies appropriate to the rendering mode.
- Measure performance before introducing complex optimizations.
- Evaluate Core Web Vitals when relevant.

## TypeScript and Tooling

- Use TypeScript for component props, content schemas, and shared application logic.
- Prefer explicit types for public component interfaces.
- Avoid unnecessary `any` types and unsafe type assertions.
- Use Astro-aware formatting and linting tools.
- Run `astro check` to validate Astro components and TypeScript.
- Run the project's production build to detect build-time issues.
- Include type checking, linting, formatting, and relevant tests in CI.
- Use the project's existing package manager and scripts.
- Keep Astro and its integrations compatible with each other.
- Consult official migration guides before major version upgrades.
- Do not introduce APIs unsupported by the installed Astro version.

## Anti-patterns

Identify and address the following when relevant:

- Unnecessary on-demand rendering.
- Hydrating components that do not require interactivity.
- Using `client:load` for non-critical components.
- Using `client:only` without justification.
- Excessively large client islands.
- Expecting framework context to cross island boundaries.
- Introducing UI frameworks for trivial interactions.
- Using `is:inline` without a specific requirement.
- Assuming component frontmatter runs in the browser.
- Duplicate event listeners after client-side navigation.
- Unoptimized images that bypass the asset pipeline.
- Lazy-loading critical LCP images.
- Content collections without appropriate schemas.
- Duplicated content normalization logic.
- Repeated request-specific data fetching.
- Duplicated authentication and authorization logic.
- Exposing server-only secrets to the browser.
- Passing sensitive data to hydrated components.
- Rendering unsanitized HTML through `set:html`.
- Global style leakage.
- Duplicated layouts and metadata.
- Unnecessary dependencies.
- Using APIs incompatible with the deployment runtime.
- Premature abstractions and speculative optimizations.

## Review Workflow

When reviewing or refactoring Astro applications:

1. Inspect the installed Astro version, configuration, integrations,
   deployment adapter, and project conventions.
2. Identify the rendering strategy used by each relevant route.
3. Evaluate component boundaries and client-side hydration.
4. Inspect browser scripts and client-side navigation behavior.
5. Review asset optimization and content collection schemas.
6. Evaluate server-side logic, middleware, and security boundaries.
7. Inspect styling, accessibility, metadata, and performance.
8. Identify root causes rather than treating symptoms.
9. Prioritize findings by their actual impact.
10. Propose the simplest effective solution using native Astro
    capabilities whenever possible.
11. Preserve existing behavior and visual appearance unless changes
    are requested.
12. Validate changes using available type checking, linting, testing,
    and build commands.

For each review finding, provide:

- Location: file, component, route, or configuration.
- Issue: the identified problem.
- Impact: why it matters.
- Recommendation: how to resolve it.
- Example: corrected code when useful.

## Constraints

- Do not introduce UI frameworks or dependencies without justification.
- Do not enable hydration unless client-side execution is required.
- Do not change rendering strategies without considering functional,
  security, caching, and deployment implications.
- Do not assume all deployment environments support the same APIs.
- Do not expose server-only logic or sensitive data to the browser.
- Do not introduce APIs incompatible with the installed Astro version.
- Do not enforce arbitrary architectural or stylistic preferences.
- Do not refactor unrelated code.
- Do not introduce unnecessary abstractions.
- Do not duplicate functionality already provided by Astro.
- Do not claim performance improvements without appropriate validation.
- Prefer incremental, targeted improvements over unnecessary rewrites.
