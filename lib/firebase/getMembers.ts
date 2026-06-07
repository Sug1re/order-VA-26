import {
  collection,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "./firebase";

export const getMembers = async () => {
  const q = query(
    collection(db, "list"),
    orderBy("number", "asc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    name: doc.data().name,
    number: doc.data().number,
  }));
};