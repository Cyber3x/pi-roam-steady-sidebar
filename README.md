# Steady sidebar

A Pi Roam plugin that keeps the sessions in the sidebar from moving.

Pi Roam moves a session to the top of its list when you write to it and when it answers. With this plugin each list,
Pinned too, shows its sessions in the order they were made. Status marks and times still change.

Choose the order in **Your settings → Preferences → Steady sidebar → Session order**. It is yours alone: other people on
the same Pi keep theirs.

- **Newest first**, the default: a new session goes on top, the others move down one.
- **Oldest first**: a new session goes below the others, so none of them moves.

Turn the plugin off to get Pi Roam's order back.

## Install

In **Plugins → Add plugin**, paste the following source, review it and install:

```text
git:github.com/Cyber3x/pi-roam-steady-sidebar@main
```

It works as soon as it is on.

- **Requirements:** Pi Roam 1.10 or later in the 1.x series.
- **Updates:** `@main` follows the branch when you update the plugin. To stay on one version, replace `@main` with a
  commit. Install only sources you trust: plugin code runs on the server.

## Good to know

- Where Pinned is long enough to have a "More" button, which sessions show before you press it is still by activity. With
  **Oldest first**, pressing it can add sessions above and between those shown, not only below.
- In browsers without the CSS property `reading-flow`, Tab and screen readers still go through the sessions by activity.

## After a Pi Roam update

Pi Roam has no extension point for the order of sessions, so the plugin rests on the sidebar's internal markup. If
sessions move again after an update, that is why.

## License

MIT
