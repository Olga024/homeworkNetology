let searchDebounce: NodeJS.Timeout;

export type TSearchResult = {
    name: string;
    description: string;
    id: number;
}

export const doSearch = (searchInput: string) => new Promise<TSearchResult[]>((resolve, reject) => {
    clearInterval(searchDebounce);
    searchDebounce = setTimeout(() => {
        const result: TSearchResult[] = [];

        if (searchInput.length > 0) {
            for (let i = 0; i < 10; i++) {
                result.push({
                    name: `Name ${i}`,
                    description: `Description ${i}`,
                    id: i
                })
            }
        }

        resolve(result);
    }, 500);
})