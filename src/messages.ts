// The texts people read.
import { steadySidebarPlugin } from "./plugin.ts";

export const messages = steadySidebarPlugin.messages({
	en: {
		group: "Steady sidebar",
		order: "Session order",
		orderLine: "By when each session was made.",
		newest: "Newest first",
		oldest: "Oldest first",
	},
});
