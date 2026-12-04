# Testing & Quality Assurance

Movie Studio follows a structured approach to software quality, combining manual validation, debugging, static code analysis, automated testing, and production build verification.

## Testing Strategy

| Testing Method | Tool | Status |
|---|---|---|
| Static Code Analysis | ESLint | Implemented |
| Production Build Verification | Vite | Implemented |
| Interactive Debugging | VS Code Debugger | Implemented |
| Manual Functional Testing | VS Code / Browser | In Progress |
| Unit Testing | Vitest | Planned |
| Component Testing | React Testing Library | Planned |
| End-to-End Testing | Playwright | Planned |
| Accessibility Testing | Lighthouse / axe | Planned |
| Performance Testing | Lighthouse | Planned |

## Documentation

- [Manual Testing Results](./manual-testing.md)

## Quality Objectives

- Ensure reliable API integration.
- Validate movie filtering and sorting.
- Prevent regressions during development.
- Provide reliable loading and error states.
- Maintain accessibility and responsive design.
- Ensure consistent user experiences.

## Testing Policy

New functionality should be validated before being merged into the main branch. Test results, identified defects, and relevant evidence should be documented throughout development.