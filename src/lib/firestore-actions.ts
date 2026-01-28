import { db } from "./firebase";
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, Timestamp, where } from "firebase/firestore";

export interface Ingredient {
    id?: string;
    name: string;
    quantity: string;
    category: string;
    addedAt: Timestamp;
    userId: string;
}

const COLLECTION_NAME = "inventory";

/**
 * Adds a new ingredient to the inventory
 */
export async function addIngredient(name: string, quantity: string, category: string, userId: string) {
    if (!userId) throw new Error("User ID is required");
    // Removed try/catch to let ScanPage handle the error and show alert
    await addDoc(collection(db, COLLECTION_NAME), {
        name,
        quantity,
        category,
        userId,
        addedAt: Timestamp.now(),
    });
    return true;
}

/**
 * Deletes an ingredient from the inventory
 */
export async function deleteIngredient(id: string) {
    try {
        await deleteDoc(doc(db, COLLECTION_NAME, id));
        return true;
    } catch (error) {
        console.error("Error deleting ingredient:", error);
        return false;
    }
}

/**
 * Subscribes to the inventory collection (Real-time)
 */
export function subscribeToInventory(userId: string, callback: (items: Ingredient[]) => void) {
    if (!userId) {
        callback([]);
        return () => { };
    }
    const q = query(
        collection(db, COLLECTION_NAME),
        where("userId", "==", userId)
        // orderBy("addedAt", "desc") // Temporarily removed to avoid index issues
    );

    return onSnapshot(q, (snapshot) => {
        const items = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Ingredient[];
        callback(items);
    }, (error) => {
        console.error("Error subscribing to inventory:", error);
        // Optionally callback with empty list or handle error state
        callback([]);
    });
}
