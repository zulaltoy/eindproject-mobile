import { addDoc, collection, deleteDoc, getDocs, query, where } from "firebase/firestore";
import { FavoriteItem } from "../navigation/types";
import { db } from "./fireBaseConfig";


export const addFavorite = async (
    uid: string,
    item: FavoriteItem
): Promise<void> =>{
    try{
        const favs = collection(db,"users",uid , "favorites");
        await addDoc(favs,item)
    }catch(error){
console.error(" adding favorite error :",error);
    }
    
}
export const getFavorites = async(
    uid:string
): Promise<FavoriteItem[]> =>{
    try{
        const favs =collection(db,"users",uid,"favorites");
        const fetcedFavs = await getDocs(favs);
        return fetcedFavs.docs.map((doc)=> doc.data() as FavoriteItem)
    }catch(error){
        console.error("fetching favorites error :" ,error);
        return[];
    }
}
export const removeFavorite = async (
    uid: string,
    tmdbId: number
): Promise<void> =>{
    try{
        const favs = collection(db,"users",uid,"favorites");
        const q = query(favs , where("id", "==", tmdbId));
        const fetcedFavs = await getDocs(q);
        fetcedFavs.forEach((docSnap)=> deleteDoc(docSnap.ref));
    }catch(error){
        console.error("deleting favorites error :",error);
    }
}