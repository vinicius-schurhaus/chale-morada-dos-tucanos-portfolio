---
name: css-best-practices
description: Provides CSS best practices for building and maintaining scalable, maintainable, and consistent front-end projects. Use when reviewing, writing, or refactoring CSS, identifying anti-patterns, improving stylesheet organization, or evaluating CSS architecture, specificity, naming conventions, and maintainability.
---

# CSS Best Practices

Apply the following guidelines when writing, reviewing, or refactoring CSS, SCSS, or other stylesheet languages.

## Core Principles

- Prioritize simplicity, readability, reusability, and maintainability.
- Follow existing project conventions and CSS methodologies.
- Prefer native CSS over JavaScript for styling and layout.
- Avoid unnecessary abstractions and dependencies.
- Preserve HTML semantics.
- Treat guidelines as contextual recommendations rather than absolute rules.

## Architecture and Organization

- Follow a consistent naming convention, such as BEM, when applicable.
- Separate global styles from component-specific styles.
- Keep styles close to the components they belong to.
- Modularize stylesheets by responsibility.
- Maintain a single source of truth for component styles.
- Reuse existing components, utilities, and design tokens.
- Combine shared styles when doing so improves maintainability.
- Follow the project's established property ordering.
- Use Stylelint and existing formatting tools.
- Write comments to explain non-obvious decisions, constraints, and workarounds.

## Selectors and Specificity

- Keep selectors simple, predictable, and minimally specific.
- Prefer class selectors over ID selectors.
- Avoid unnecessarily qualified selectors.
- Avoid deeply nested selectors and excessive combinators.
- Avoid overly broad selectors that leak styles into unrelated components.
- Use descriptive class names that communicate their purpose.
- Avoid defining the same component across unrelated contexts.
- Avoid using `!important` to resolve specificity conflicts.
- Avoid unnecessary inline styles.
- Prefer composing classes over duplicating styles.
- Avoid generating class names through preprocessor string concatenation when it reduces discoverability.

### Avoid

```css
body #container div.navigation ul li {
  color: red !important;
}
```

### Prefer

```css
.navigation__item {
  color: var(--color-error);
}
```

## Cascade and Overrides

- Define base styles with only the properties shared by all variants.
- Add variant-specific styles through explicit modifiers.
- Avoid applying styles that must frequently be undone.
- Understand inheritance and cascade before introducing overrides.
- Use shorthand properties only when their reset behavior is intentional.
- Prefer explicit longhand properties when modifying individual values.

### Avoid

```css
.heading {
  padding-bottom: 1rem;
  border-bottom: 1px solid;
}

.heading--plain {
  padding-bottom: 0;
  border-bottom: none;
}
```

### Prefer

```css
.heading--bordered {
  padding-bottom: 1rem;
  border-bottom: 1px solid;
}
```

## Values and Design Tokens

- Use CSS custom properties for reusable design values.
- Reuse existing design tokens for colors, spacing, typography, and other shared properties.
- Avoid unexplained magic numbers.
- Avoid hard-coded values when relative or reusable values are more appropriate.
- Use relative units such as `rem`, `em`, `%`, and `fr` where appropriate.
- Prefer unitless line heights.
- Use consistent color notation according to project conventions.
- Do not create new design tokens for every isolated value without a clear reason.

### Avoid

```css
.card {
  padding: 17px;
  color: #333333;
  font-size: 16px;
  line-height: 24px;
}
```

### Prefer

```css
.card {
  padding: var(--spacing-md);
  color: var(--color-text);
  font-size: 1rem;
  line-height: 1.5;
}
```

## Layout and Responsiveness

- Build responsive layouts that accommodate different viewport sizes and content lengths.
- Prefer natural document flow over manual positioning.
- Avoid forcing layouts through arbitrary offsets or magic numbers.
- Let content and internal spacing determine component dimensions when possible.
- Avoid unnecessary fixed widths and heights.
- Use size constraints when appropriate.
- Let parent containers control the positioning and spacing of their children.
- Keep reusable components independent of their surrounding layout.
- Use descriptive, consistent media queries.
- Respect the natural behavior of block and inline elements.
- Avoid modifying semantic HTML solely to accommodate styling.

### Avoid

```css
.button {
  width: 180px;
  height: 40px;
  margin-left: 15px;
}
```

### Prefer

```css
.button {
  padding: 0.75rem 1rem;
}

.button-group {
  display: flex;
  gap: 1rem;
}
```

## CSS Preprocessors

Apply these guidelines when the project uses Sass, Less, or another preprocessor.

- Keep nesting shallow, preferably no more than three levels.
- Avoid unnecessary mixins.
- Use mixins for meaningful, reusable patterns.
- Avoid excessive use of `@extend`, which can generate complex selectors and unexpected cascade behavior.
- Avoid manually generating vendor prefixes when automated tooling is available.
- Prefer native CSS features when they adequately solve the problem.
- Do not introduce a preprocessor without a clear project requirement.

## Performance

- Remove unused and duplicated CSS when safe.
- Minify production stylesheets.
- Load only the stylesheets required by the page or component.
- Defer non-critical styles when appropriate.
- Limit unnecessary font families, weights, and font files.
- Avoid excessive layout recalculations and expensive painting operations.
- Pay particular attention to frequently animated properties.
- Use `will-change` sparingly and only when justified by measured performance issues.
- Do not sacrifice readability or maintainability for speculative micro-optimizations.

## Browser Compatibility

- Respect the project's supported browser targets.
- Verify compatibility before introducing CSS features that may not be supported.
- Use the project's existing CSS reset or normalization strategy.
- Use tools such as Autoprefixer and Browserslist when configured.
- Avoid introducing redundant vendor prefixes, resets, or polyfills.
- Provide fallbacks when required by browser support constraints.

## Anti-patterns

Identify and address the following when relevant:

- Excessive selector specificity.
- Deep selector nesting.
- Reactive use of `!important`.
- Unnecessary ID selectors.
- Unnecessarily qualified selectors.
- Global style leakage.
- Duplicated declarations and component definitions.
- Unexplained magic numbers.
- Hard-coded values that prevent flexibility.
- Unnecessary fixed dimensions.
- Layouts relying on arbitrary offsets.
- Styles that repeatedly override or undo previous declarations.
- Unnecessary inline styles.
- Excessive preprocessor abstractions.
- Unused CSS.
- Unnecessary dependencies.
- Premature performance optimizations.

## Review Workflow

When reviewing or refactoring CSS:

1. Inspect the existing styles, conventions, architecture, and tooling.
2. Identify relevant anti-patterns and maintainability issues.
3. Determine the root cause instead of treating symptoms.
4. Prioritize issues by their actual impact.
5. Propose the simplest effective solution.
6. Reuse existing design tokens, components, and utilities.
7. Preserve existing behavior and visual appearance unless changes are requested.
8. Validate changes using available linting and testing tools.

For each review finding, provide:

- Location: file, selector, or declaration.
- Issue: the identified problem.
- Impact: why it matters.
- Recommendation: how to resolve it.
- Example: corrected code when useful.

## Constraints

- Do not introduce new frameworks, preprocessors, or dependencies without justification.
- Do not enforce arbitrary stylistic preferences.
- Do not refactor unrelated code.
- Do not introduce unnecessary abstractions.
- Do not change established conventions without a clear benefit.
- Do not remove styles without considering their usage and side effects.
- Prefer incremental, targeted improvements over unnecessary rewrites.