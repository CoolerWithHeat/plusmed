import Dexie from "dexie";
import type { ConversationItem } from "../types/_authenticated/messenger/chat";

class MessengerDatabase extends Dexie {
	public messenger!: Dexie.Table<ConversationItem, string | number>;

	constructor() {
		super("xmeddb");

		this.version(1).stores({
			messenger: "id,lastSeen,name,type",
		});
	}
}

const db = new MessengerDatabase();

db
	.open()
	.then(() => {
		console.log("Database opened successfully");
	})
	.catch((error: Error) => {
		console.error(`Database open failed: ${error.message}`);
	});

export default db;
