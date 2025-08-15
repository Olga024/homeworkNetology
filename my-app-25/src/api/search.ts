import { getRandomBetween } from "../utils";
import { TSearchResultItem } from "./types";

let searchDebounce: NodeJS.Timeout;

export const doSearch = (searchString: string) => {
    return new Promise<TSearchResultItem[]>((resolve, reject) => {
        clearInterval(searchDebounce);
        const delay = getRandomBetween(5, 15);
        searchDebounce = setTimeout(() => {
            const lim = getRandomBetween(3, 15);
            let result: TSearchResultItem[] = [];
            for (let i = 0; i < lim; i++) {
                result.push({
                    id: i,
                    gosNumber: `${searchString} GosNomer ${i}`,
                    vin: `${searchString} Vin ${i}`,
                })
            }
            resolve(result);
        }, delay * 100);
    })
}