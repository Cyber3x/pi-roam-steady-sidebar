// The page: a sidebar section that draws nothing and, from inside the sidebar, keeps its sessions in place, and
// the setting for their order.
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { CodingRailSections } from "@earendil-works/pi-roam/v1/web/coding";
import { preferenceView, usePreference } from "@earendil-works/pi-roam/v1/web/preferences";
import { useLayoutEffect, useRef } from "react";
import { SessionOrder } from "./choices.ts";
import { messages } from "./messages.ts";
import { keepPlaced } from "./order.ts";
import { steadySidebarPlugin } from "./plugin.ts";
import { SessionOrderRow } from "./settings.tsx";

export default defineFacet((_host, self) => {
	self.contribute(CodingRailSections, [
		{ slot: "header", part: steadySidebarPlugin.id("order"), order: 99, component: Steady },
	]);
	preferenceView(self, {
		preference: SessionOrder,
		title: messages.message("order"),
		description: messages.message("orderLine"),
		group: messages.message("group"),
		component: SessionOrderRow,
	});
	self.contribute(Translations, messages.translations);
});

function Steady() {
	const here = useRef<HTMLSpanElement>(null);
	const [order] = usePreference(SessionOrder);
	useLayoutEffect(() => {
		const rail = here.current?.closest<HTMLElement>("[data-coding-rail]");
		return rail ? keepPlaced(rail, order) : undefined;
	}, [order]);
	return <span hidden ref={here} />;
}
