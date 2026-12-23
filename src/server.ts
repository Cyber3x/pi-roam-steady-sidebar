// Declares the preference, so the server keeps and checks it.
import { defineFacet } from "@earendil-works/pi-roam/v1";
import { Preferences } from "@earendil-works/pi-roam/v1/server/preferences";
import { SessionOrder } from "./choices.ts";

export default defineFacet((_host, self) => {
	self.contribute(Preferences, [SessionOrder]);
});
