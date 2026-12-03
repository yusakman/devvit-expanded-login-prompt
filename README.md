# devvit-expanded-login-prompt

Minimal reproduction for a Devvit Web issue: **Reddit's login/signup modal is
rendered behind the app while the web view is in expanded mode**, so
`showLoginPrompt()` appears to do nothing.

This repo exists to accompany a bug report on
[`reddit/devvit`](https://github.com/reddit/devvit/issues). It is not a real app.

## Summary

- **Expected:** for a logged-out viewer, calling `showLoginPrompt()` shows
  Reddit's Sign Up / Log In modal on top of the app.
- **Actual (desktop web, expanded mode):** the modal is drawn in the host page
  behind the full-screen expanded web view, so it is invisible. The tap looks
  like a no-op.
- Reddit's own **Join** button in the expanded-view header behaves the same way,
  which suggests the host overlay (modal) is simply layered below the expanded
  web view.

## Environment

- Devvit packages / CLI `0.15.4` (`@devvit/web`, `@devvit/start`, `devvit`)
- Desktop web browser (reproduced in Chrome on reddit.com)
- Logged-out viewer (signed out of Reddit, or a private window)

## Run it

Prerequisites: Node 24+, a test subreddit you moderate, and a logged-in Devvit
CLI.

```sh
npm install
devvit login

# Point the app at your test subreddit (devvit.json -> dev.subreddit)
# and change "name" if the app account name is already taken.

npm run build
devvit upload            # or: devvit playtest <your-test-subreddit>
```

Then create a post: use the subreddit moderator menu item
**"Create login-prompt repro post"**, or reinstall the app (the `onAppInstall`
trigger creates one).

## Repro steps

1. Make sure you are **logged out of Reddit** (private window works best).
2. Open the repro post. The inline splash shows.
3. Tap **Play** — the app opens in expanded mode.
4. Tap **`showLoginPrompt()` (expanded)**.
   - Expected: Reddit's login/signup modal appears on top.
   - Actual: nothing visible — the modal is behind the expanded web view.
5. Optional: tap **`exitExpandedMode()` then `showLoginPrompt()`** to compare.
   Leaving expanded mode first makes the modal visible, which is the workaround
   used by the reporting app.
6. Optional: tap Reddit's own **Join** in the expanded header — same result.

## Workaround used by the reporting app

Reddit draws the login modal in the host page, so the app leaves expanded mode
first and fires the prompt from the (now visible) inline surface:

1. On the "Sign in" tap in expanded mode, stash a flag and call
   `exitExpandedMode(event)`.
2. The inline entry point (and a `focus` listener plus a short timer, so it
   works whether or not the web view is reloaded) calls `showLoginPrompt()`.

This works, but it means the game has to collapse out of expanded mode just to
show a login prompt, which is why the underlying layering looks like the real
bug.

## Files

- `devvit.json` — inline `default` entrypoint + expanded `game` entrypoint.
- `src/client/splash.{html,ts}` — inline splash; `Play` calls
  `requestExpandedMode(event, 'game')`.
- `src/client/game.{html,ts}` — expanded view with the two `showLoginPrompt`
  buttons.
- `src/server/` — tiny Hono server that creates the post (mod menu item +
  `onAppInstall`).
