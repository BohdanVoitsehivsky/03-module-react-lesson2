import axios from "axios";
import type { Articles } from "../types/article";
interface FetchArticlesResponse {
  hits: Articles[];
  nbPages: number;
}



export const getArticles = async (searchValue: string) => { 
    const res = await axios.get<FetchArticlesResponse>(`https://hn.algolia.com/api/v1/search?query=${searchValue}`);
    return res.data.hits;
 }