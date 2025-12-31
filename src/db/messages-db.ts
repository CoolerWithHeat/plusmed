// messages-db.ts
import Dexie from "dexie";

export interface ChatData {
	id: string | number;
	lastSeen?: Date | string;
	name?: string;
	type?: string;
	[key: string]: unknown;
}

class MessengerDatabase extends Dexie {
	public messenger!: Dexie.Table<ChatData, string | number>;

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
