import Dexie from "dexie";

const db = new Dexie("xmeddb");

db.version(1).stores({
	messenger: "id,lastSeen,name,type",
});

db
	.open()
	.then((res) => {
		console.log("Opened database: ", res);
	})
	.catch((e) => {
		console.error(`Open failed: ${e}`);
	});

export default db;
