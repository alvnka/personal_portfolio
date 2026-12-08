# AGENTS.md

## Repository Guidance

### Theme and Colours

- Treat `src/theme/theme.ts` as the source of truth for every colour used in the application.
- Add every base colour and alpha/overlay variant to the exported `palette` object before using it in a component.
- Import `palette` from `src/theme/theme.ts` instead of writing hex, RGB, RGBA, named, or `transparent` colour strings in component or CSS files.
- Prefer MUI theme tokens such as `primary.main`, `background.default`, `text.primary`, and `divider` where they represent the same semantic colour.
- Do not add local colour constants in components. Keep palette additions centralized in `src/theme/theme.ts`.
- Preserve the existing cream, navy, and maroon visual system unless the user explicitly requests a design change.
