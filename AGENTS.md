# Boodoo Meteor Starter - Agent Guidelines

- Use `boodoo/css` and `boodoo/react` (`useDisclosure()`) in `client/main.tsx`.
- Wrap text in semantic elements (`<p>`, `<span>`, `<h1>`–`<h6>`, `<label>`), never raw inside `<div>`.
- Run `npm run typecheck` after changes.

- **Icons**: Always use `haticons` (`<i class="hi-..." aria-hidden="true"></i>`, https://www.npmjs.com/package/haticons) instead of inline `<svg>` or other icon libraries.
