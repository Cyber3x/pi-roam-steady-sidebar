// The person's choices, a preference each.
import { oneOf } from "@earendil-works/pi-roam/v1";
import { ORDERS, type Order } from "./order.ts";
import { steadySidebarPlugin } from "./plugin.ts";

/** Which sessions stand first in each list. */
export const SessionOrder = steadySidebarPlugin.preference<Order>("order", {
	version: 1,
	schema: oneOf(...ORDERS),
	default: "newest",
});
