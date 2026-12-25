# Instant App Grid Refresh

A lightweight GNOME Shell extension that refreshes the App Grid promptly (~400 ms debounced) whenever applications are installed, removed, or hidden via `.desktop` files.

## Why?

In GNOME Shell (`ui/appDisplay.js` + `ui/main.js`), `AppDisplay` handles `Shell.AppSystem::installed-changed` using `Main.queueDeferredWork()`, which waits either:
- **20 seconds** (`DEFERRED_TIMEOUT_SECONDS = 20`) while idle, or
- Until `AppDisplay` emits `notify::mapped` on the first frame of opening the App Grid (`Meta.LaterType.BEFORE_REDRAW`), where layout/pagination updates can lag behind the opening transition and appear stale until you close and open the App Grid a **second** time.

This extension listens to `installed-changed` and triggers `AppDisplay._redisplay()` after a short 400 ms debounce so the App Grid is already updated before you press `Super`.

## Compatibility
- GNOME Shell 48–51 (tested on Fedora 45 / GNOME Shell 51.2)
- UUID: `instant-app-grid-refresh@anira.local`

## Local Development Install

```bash
ln -s /home/anira/Projects/gnome-instant-app-grid-refresh \
  ~/.local/share/gnome-shell/extensions/instant-app-grid-refresh@anira.local
```

Then log out and back in, and enable **Instant App Grid Refresh** in Extension Manager (or run `gnome-extensions enable instant-app-grid-refresh@anira.local`).

## License
MIT
