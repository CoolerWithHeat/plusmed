import db from "./messages-db";

export default function MessengerDB() {
  const table = db.messenger;

  const getChat = async id => {
    try {
      return await table.get(id);
    } catch (err) {
      return err;
    }
  };

  const saveChat = async data => {
    try {
      return await table.add(data);
    } catch (err) {
      return err;
    }
  };

  const updateChat = async (id, data) => {
    try {
      return await table.update(id, data);
    } catch (err) {
      return err;
    }
  };

  const deleteDatabase = async () => {
    try {
      return await db.delete();
    } catch (err) {
      return err;
    }
  };

  return { getChat, saveChat, updateChat, deleteDatabase };
}
