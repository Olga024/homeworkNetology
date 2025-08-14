import { TSearchResultItem } from "../context/SearchState";

let searchDebounce: NodeJS.Timeout;

export const doSearch = (searchString: string) => {
    return new Promise<TSearchResultItem[]>((resolve, reject) => {
        clearInterval(searchDebounce);
        searchDebounce = setTimeout(() => {
            const result: TSearchResultItem[] = [];

            if (searchString.length > 0) {
                for (let i = 0; i < 10; i++) {
                    result.push({
                        id: i,
                        gosNomer: `string${i}`,
                        vin: `string${i}`,
                    })
                }
            }

            resolve(result);
        }, 500);
    });
}