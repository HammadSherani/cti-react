import { collection, doc, setDoc, updateDoc } from "firebase/firestore"
import {db} from "../../../configs/firebase"

export async function InsertAuth (data) {
    try {
        const authRef = doc(collection(db,"auth"),data?.url)
        await setDoc(authRef, data);
        return true
    } catch (error) {
        console.error(error)
        return false
    }
}

export async function updateAuth(data) {
    try {
        const authRef = doc(collection(db,"auth"),data?.url)
        await updateDoc(authRef, data);
    } catch (error) {
        console.error(error)
    }
}  