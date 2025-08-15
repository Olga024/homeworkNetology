import { getRandomBetween } from "../utils";

let searchDebounce: NodeJS.Timeout;

export const doSearch = (searchString: string) => {
    return new Promise<any>((resolve, reject) => {
        clearInterval(searchDebounce);
        const delay = getRandomBetween(5, 15);
        searchDebounce = setTimeout(() => {
            const lim = getRandomBetween(3, 15);
            let result: any = [];
            for (let i = 0; i < lim; i++) {
                result.push({
                    id: i,
                    name: `${searchString} ${i}`,
                    age: i
                })
            }
            resolve(result);
        }, delay * 100);
    })
}