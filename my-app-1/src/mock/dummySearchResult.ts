import { TSearchResultItem } from "../context/SearchState";
import { getRandomItemFromArray, getRAndomVIN } from "../utils/random";

const tradeMarks = [
    'WolkVagen',
    'ZAZ',
    'VAZ',
    'OPEL'
];

export const getDummySearchResult = (searchString: string) => {
    const dummyResults: TSearchResultItem[] = [];
    // TODO generate dummyResults from searchString
    // ...
    //
    for (let i = 0; i < 10; i++) {
        dummyResults.push({
            id: i + 1,
            tradeMark:getRandomItemFromArray(tradeMarks),
            vin: getRAndomVIN(),
            stateNumber: 'stateNumber',
            owner: 'owner',
        });
    }
    return dummyResults;
}