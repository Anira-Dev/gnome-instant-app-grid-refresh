import GLib from 'gi://GLib';
import Shell from 'gi://Shell';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

// Debounce window so batch package installs/removals trigger a single refresh.
const REFRESH_DEBOUNCE_MS = 400;

export default class InstantAppGridRefreshExtension extends Extension {
    _timeoutId = 0;

    enable() {
        Shell.AppSystem.get_default().connectObject(
            'installed-changed',
            () => this._scheduleRefresh(),
            this
        );
    }

    disable() {
        Shell.AppSystem.get_default().disconnectObject(this);
        this._clearTimeout();
    }

    _clearTimeout() {
        if (this._timeoutId !== 0) {
            GLib.source_remove(this._timeoutId);
            this._timeoutId = 0;
        }
    }

    _scheduleRefresh() {
        this._clearTimeout();
        this._timeoutId = GLib.timeout_add(
            GLib.PRIORITY_DEFAULT_IDLE,
            REFRESH_DEBOUNCE_MS,
            () => {
                this._timeoutId = 0;
                this._refreshAppGrid();
                return GLib.SOURCE_REMOVE;
            }
        );
    }

    _refreshAppGrid() {
        const appDisplay = Main.overview?._overview?.controls?._appDisplay;
        if (!appDisplay || typeof appDisplay._redisplay !== 'function')
            return;

        appDisplay._redisplay();
        appDisplay._grid?.queue_relayout?.();
    }
}
