export const doSearch = (searchString:string) => {
    return new Promise<any>((resolve, reject) => {
        let result:any = [];
        for (let i = 0; i < 10; i++) {
            result.push({
                id: i,
                name: `${searchString} ${i}`,
                age: i
            })
        }
        resolve(result);
    })
}