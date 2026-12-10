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
