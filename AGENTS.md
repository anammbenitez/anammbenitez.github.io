## Development

The human runs their own dev server (`npm run dev`, port 4321). Astro keeps one lock file per project, so `astro dev stop` and `astro dev status` act on that server. **Agents must never use them, and must never use `astro dev --background`**: stopping it would kill the human's server.

Agents run their own server on port 4322, ignoring the lock, as a long-lived job of the agent harness (for example `bash_background`). `--background` does not start with `--ignore-lock`, so run it in the foreground:

```
npx astro dev --ignore-lock --port 4322
```

- Open `http://localhost:4322` for checks, never port 4321.
- Stop it only by stopping the job that runs it (for example `job_stop`), never with `astro dev stop`.
- Before finishing, confirm that 4322 no longer answers and that 4321 is untouched.
- Do not start a second agent server if 4322 already answers.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
