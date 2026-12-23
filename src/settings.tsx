// The setting's row in Your settings.
import { useMessages } from "@earendil-works/pi-roam/v1/web";
import {
	PreferenceChoice,
	type PreferenceControlProps,
	usePreference,
} from "@earendil-works/pi-roam/v1/web/preferences";
import { SessionOrder } from "./choices.ts";
import { messages } from "./messages.ts";
import { ORDERS, type Order } from "./order.ts";

export function SessionOrderRow(named: PreferenceControlProps) {
	const [value, set] = usePreference(SessionOrder);
	const { t } = useMessages(messages);
	const options = ORDERS.map((order) => ({ value: order, label: t<Order>(order) }));
	return <PreferenceChoice<Order> onPick={set} options={options} value={value} {...named} />;
}
