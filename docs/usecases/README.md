# Use cases

Each file here documents one feature ("use case") the project practices:

1. A **Spec** — what the feature should do, in plain language for any collaborator.
2. A **Build log** — the exact steps taken to build the reference example
   (dependencies, config changes, files, and the reasoning), so it can be replicated.

## How reference examples are organized

For a use case named `<usecase>`:

| Location | Committed? | Purpose |
| --- | --- | --- |
| `docs/usecases/<usecase>.md` | ✅ yes | spec + build log (this folder) |
| `src/examples/<usecase>/` | 🚫 git-ignored | the runnable, modular example code |
| `src/app/example-<usecase>.tsx` | 🚫 git-ignored | one-line route shim so the example runs as a local tab |

The example code is **git-ignored on purpose**: it's a personal reference that runs
locally without cluttering the repo or the user's own practice work. Collaborators get
the spec (this folder); the runnable example stays local.

To open an example while developing: run `npx expo start` and tap the auto-generated
`example-<usecase>` tab. (Fallbacks: deep link `looply://example-<usecase>`, or on web
visit `/example-<usecase>`.)

## Index

- [Horizontal image list](./image-list.md)
