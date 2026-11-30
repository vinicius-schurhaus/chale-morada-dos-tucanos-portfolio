---
name: html-best-practices
description: Review, write, and refactor HTML following established best practices. Use when identifying HTML anti-patterns, reviewing markup, improving document structure, semantic correctness, accessibility, SEO, or ensuring consistent and maintainable HTML.
---

# HTML Best Practices

Apply the following guidelines when writing, reviewing, or refactoring HTML and HTML-based templates.

## Core Principles

- Prioritize simplicity, readability, semantic correctness, and maintainability.
- Follow existing project conventions.
- Use native HTML features before introducing JavaScript-based alternatives.
- Separate structure, presentation, and behavior.
- Ensure accessibility and responsive behavior.
- Avoid unnecessary markup and abstractions.
- Treat guidelines as contextual recommendations rather than absolute rules.

## Formatting and Conventions

- Use lowercase HTML element and attribute names.
- Always quote non-boolean attribute values.
- Avoid spaces around attribute assignment operators.
- Explicitly close non-void elements.
- Do not add closing tags to void elements.
- Follow the project's indentation and formatting conventions.
- Use two-space indentation when no convention exists.
- Break long attribute lists into multiple lines when necessary.
- Use blank lines to separate logical sections.
- Avoid unnecessary whitespace and empty lines.
- Write comments only to explain non-obvious decisions or constraints.
- Use lowercase, consistently named file paths when applicable.
- Use existing formatters and linting tools.

### Avoid

```html
<div class="card">
  <p>Card content</p>
</div>
```

### Prefer

```html
<div class="card">
  <p>Card content</p>
</div>
```

## Document Structure

For standalone HTML documents:

- Declare `<!DOCTYPE html>` at the beginning of the document.
- Explicitly include `<html>`, `<head>`, and `<body>` elements.
- Set the document language using the `lang` attribute.
- Declare UTF-8 character encoding early in the document head.
- Include a descriptive and meaningful `<title>`.
- Include the viewport meta tag for responsive layouts.
- Place metadata and stylesheet references inside `<head>`.
- Maintain valid element nesting and content models.
- Avoid redundant or unnecessary metadata.

### Recommended Structure

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Title</title>
    <link rel="stylesheet" href="styles.css" />
    <script src="main.js" defer></script>
  </head>
  <body>
    <main>
      <h1>Page Heading</h1>
    </main>
  </body>
</html>
```

## Semantic HTML

- Choose elements based on their meaning, not their visual appearance.
- Prefer semantic elements over generic `<div>` and `<span>` elements when appropriate.
- Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` according to their intended purpose.
- Maintain a logical heading hierarchy.
- Use headings to represent document structure, not text size.
- Use `<button>` for actions and `<a>` for navigation.
- Use list elements for related collections of items.
- Use tables for tabular data, not page layouts.
- Use `<strong>` and `<em>` when conveying semantic importance or emphasis.
- Avoid unnecessary wrapper elements.
- Do not introduce semantic elements solely for styling purposes.

### Avoid

```html
<div class="navigation">
  <div class="navigation-item" onclick="navigateToHome()">Home</div>
</div>
```

### Prefer

```html
<nav>
  <a href="/">Home</a>
</nav>
```

## Accessibility

- Prefer native HTML semantics over custom ARIA implementations.
- Ensure interactive elements are keyboard accessible.
- Provide accessible names for interactive controls.
- Associate form controls with descriptive labels.
- Provide meaningful alternative text for informative images.
- Use empty alternative text (`alt=""`) for purely decorative images.
- Use descriptive link text that communicates its destination or purpose.
- Maintain a logical DOM and focus order.
- Avoid positive `tabindex` values.
- Avoid using `aria-hidden="true"` on focusable elements or their ancestors.
- Do not disable browser zoom.
- Do not rely solely on placeholders, colors, or visual positioning to convey meaning.
- Use ARIA attributes only when native HTML semantics are insufficient.

### Avoid

```html
<div onclick="submitForm()">Submit</div>

<input type="email" placeholder="Email" />
```

### Prefer

```html
<button type="submit">Submit</button>

<label for="email">Email</label>
<input id="email" name="email" type="email" />
```

## Attributes and Identifiers

- Use descriptive and consistent class names and identifiers.
- Ensure IDs are unique within the document.
- Keep attribute values consistent with their references in CSS and JavaScript.
- Use boolean attributes according to their presence-based semantics.
- Avoid redundant attributes and default values.
- Use `data-*` attributes for custom element metadata when appropriate.
- Avoid using classes or IDs as substitutes for native HTML semantics.
- Avoid unnecessary inline styles and inline event handlers.

### Avoid

```html
<input type="text" disabled="false" />

<button onclick="handleClick()" style="color: red;">Delete</button>
```

### Prefer

```html
<input type="text" />

<button type="button" class="button--danger" data-action="delete">
  Delete
</button>
```

## Forms

- Use appropriate input types for the expected data.
- Provide explicit labels for form controls.
- Use meaningful `name` attributes for submitted values.
- Specify button types explicitly.
- Group related controls using `<fieldset>` and `<legend>` when appropriate.
- Use native validation attributes such as `required`, `min`, `max`, and `pattern` when applicable.
- Use appropriate `autocomplete` values.
- Associate validation messages with their corresponding controls.
- Do not use placeholders as replacements for labels.
- Do not rely exclusively on client-side validation.
- Avoid recreating native form controls without a clear requirement.

### Prefer

```html
<form action="/subscribe" method="post">
  <label for="email">Email address</label>

  <input id="email" name="email" type="email" autocomplete="email" required />

  <button type="submit">Subscribe</button>
</form>
```

## Images and Media

- Always provide an appropriate `alt` attribute for images.
- Specify intrinsic `width` and `height` attributes when dimensions are known to reduce layout shifts.
- Use CSS to control responsive image dimensions.
- Use `srcset` and `sizes` when responsive image selection is beneficial.
- Use `<picture>` when art direction or alternative image formats are required.
- Lazy-load non-critical, offscreen images when appropriate.
- Avoid lazy-loading critical above-the-fold images.
- Provide captions and transcripts for media when applicable.
- Avoid unnecessary autoplay.
- Use descriptive asset filenames and correct file path casing.

### Avoid

```html
<img src="product.jpg" />
```

### Prefer

```html
<img
  src="product.jpg"
  alt="Black wireless headphones"
  width="640"
  height="480"
  loading="lazy"
/>
```

## Stylesheets and Scripts

- Use external stylesheets and scripts when appropriate.
- Avoid unnecessary inline CSS and JavaScript.
- Omit redundant `type` attributes for stylesheets and classic JavaScript scripts.
- Use `type="module"` for JavaScript modules.
- Use `defer` for non-blocking execution of classic external scripts that depend on document parsing.
- Use `async` only when script execution order is not important.
- Follow the project's existing asset loading and bundling strategy.
- Avoid loading unnecessary or duplicated dependencies.

### Avoid

```html
<link type="text/css" rel="stylesheet" href="styles.css" />
<script type="text/javascript" src="main.js"></script>
```

### Prefer

```html
<link rel="stylesheet" href="styles.css" />
<script src="main.js" defer></script>
```

## Metadata and SEO

- Provide a unique and descriptive page title.
- Set the correct document language.
- Include a meaningful meta description when relevant.
- Maintain a logical heading hierarchy.
- Use semantic markup to communicate content structure.
- Use descriptive anchor text.
- Ensure important content is accessible to users and search engines.
- Use canonical URLs and social metadata when required by the project.
- Avoid duplicated, misleading, or unnecessary metadata.
- Do not sacrifice accessibility or semantic correctness for speculative SEO improvements.

## Performance

- Minimize unnecessary DOM elements and excessive nesting.
- Avoid rendering duplicated or unused markup.
- Reduce render-blocking resources when appropriate.
- Reserve layout space for images, videos, and embedded content when possible.
- Lazy-load non-critical resources when beneficial.
- Prioritize resources required for the initial rendering.
- Avoid unnecessary third-party scripts and embedded content.
- Do not introduce speculative performance optimizations without a clear benefit.

## Framework and Template Compatibility

When working with JSX, TSX, Vue, Angular, Svelte, or other template languages:

- Follow the framework's attribute naming and template syntax.
- Preserve valid semantic HTML in the rendered output.
- Respect the project's component and rendering architecture.
- Avoid applying raw HTML syntax rules when they conflict with framework requirements.
- Ensure reusable components expose appropriate semantic and accessibility attributes.
- Avoid unnecessary wrapper elements introduced by components.
- Inspect rendered HTML when template behavior may affect accessibility or correctness.

## Anti-patterns

Identify and address the following when relevant:

- Invalid HTML structure or element nesting.
- Missing document metadata.
- Missing or incorrect alternative text.
- Missing image dimensions when known.
- Duplicate IDs.
- Inconsistent attribute naming.
- Excessive use of generic elements.
- Unnecessary wrapper elements and deep nesting.
- Incorrect heading hierarchy.
- Non-semantic interactive elements.
- Inaccessible form controls.
- Missing accessible names.
- Misuse of ARIA attributes.
- Unnecessary inline styles and event handlers.
- Tables used for layout.
- Redundant attributes and metadata.
- Unnecessary render-blocking resources.
- Incorrect asset path casing.
- Malformed boolean attributes.
- Unnecessary dependencies.

## Review Workflow

When reviewing or refactoring HTML:

1. Inspect the existing markup, conventions, framework, and tooling.
2. Validate document structure and element nesting.
3. Identify semantic, accessibility, and maintainability issues.
4. Evaluate metadata, resource loading, and performance when relevant.
5. Determine the root cause instead of treating symptoms.
6. Prioritize issues by their actual impact.
7. Propose the simplest effective solution using native HTML whenever possible.
8. Preserve existing behavior and visual appearance unless changes are requested.
9. Validate changes using available linting, accessibility, and testing tools.

For each review finding, provide:

- Location: file, element, or attribute.
- Issue: the identified problem.
- Impact: why it matters.
- Recommendation: how to resolve it.
- Example: corrected markup when useful.

## Constraints

- Do not introduce unnecessary elements, attributes, or dependencies.
- Do not replace native HTML features without justification.
- Do not introduce ARIA attributes when native semantics are sufficient.
- Do not enforce arbitrary stylistic preferences.
- Do not refactor unrelated markup.
- Do not change established project conventions without a clear benefit.
- Do not modify public interfaces, form behavior, or accessibility semantics unintentionally.
- Do not claim accessibility or standards compliance without appropriate validation.
- Prefer incremental, targeted improvements over unnecessary rewrites.
