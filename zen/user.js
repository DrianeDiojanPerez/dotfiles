user_pref("zen.view.use-single-toolbar", false);
user_pref("zen.view.compact.enable-at-startup", false);
user_pref("zen.workspaces.continue-where-left-off", true);
user_pref("zen.swipe.is-fast-swipe", false);
user_pref("zen.view.window.scheme", 0);
user_pref("zen.view.show-newtab-button-top", false);
// Linux location through geoclue never answers here, and beaconDB has no
// Wi-Fi data for Belize, so the browser reports a fixed spot on Marbee Cone Avenue.
// To use beaconDB again: "https://api.beacondb.net/v1/geolocate"
user_pref("geo.provider.use_geoclue", false);
user_pref("geo.provider.network.url", "data:application/json,{\"location\":{\"lat\":17.5106,\"lng\":-88.2051},\"accuracy\":50}");
user_pref("zen.view.compact.should-enable-at-startup", false);
user_pref("zen.glance.activation-modifiers", "alt");
user_pref("zen.spaces-sync.normal-tabs", true);
user_pref("sidebar.visibility", "hide-launcher");
user_pref("browser.toolbars.bookmarks.visibility", "always");
user_pref("browser.bookmarks.showMobileBookmarks", false);
user_pref("layout.css.prefers-color-scheme.content-override", 0);
user_pref("extensions.activeThemeID", "{51fd00e2-c195-4740-824f-c8e789b1c066}");
user_pref("browser.download.dir", "/home/ddperez/Downloads/zen");
user_pref("browser.download.folderList", 2);
user_pref("signon.rememberSignons", false);
user_pref("dom.forms.autocomplete.formautofill", true);
user_pref("privacy.history.custom", true);
user_pref("privacy.clearOnShutdown_v2.formdata", true);
user_pref("devtools.netmonitor.persistlog", true);
user_pref("devtools.webconsole.persistlog", true);
// These only pick the fonts, they do not ship them. On a new machine run
// "sudo pacman -S ttf-dejavu" first, or Zen falls back to the system fonts.
user_pref("font.default.x-western", "sans-serif");
user_pref("font.name.sans-serif.x-western", "DejaVu Sans");
user_pref("font.name.serif.x-western", "DejaVu Serif");
user_pref("font.name.monospace.x-western", "DejaVu Sans Mono");
user_pref("font.name.sans-serif.x-unicode", "DejaVu Sans");
user_pref("font.name.serif.x-unicode", "DejaVu Serif");
user_pref("font.name.monospace.x-unicode", "DejaVu Sans Mono");
user_pref("xpinstall.signatures.required", false);
