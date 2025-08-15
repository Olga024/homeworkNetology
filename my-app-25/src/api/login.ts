import { getRandomBetween } from "../utils";
import { TUser } from "./types";

let debounceGetUser: NodeJS.Timeout;
export const getUser = () => {
    clearInterval(debounceGetUser);
    const delay = getRandomBetween(5, 15);
    return new Promise<TUser | null>((resolve) => {
        debounceGetUser = setTimeout(() => {
            let currentUser = null;
            // get data from localStorage here
            // ...

            resolve(currentUser);
        }, delay * 100);
    });
}

let debounceDoLogin: NodeJS.Timeout;
export const doLogin = ({ login, password }: { login: string; password: string; }) => {
    return new Promise<TUser>((resolve) => {
        clearInterval(debounceDoLogin);
        const delay = getRandomBetween(5, 15);
        debounceDoLogin = setTimeout(() => {
            const newUser = {
                id: 1,
                login,
                email: `${login}@myapp.local`
            }

            // set localStorage data here
            // ...

            resolve(newUser);
        }, delay * 100);
    });
}

export const doLogout = () => {
    return new Promise<TUser | null>((resolve, reject) => {
        // clear localStorage data here
        // ...

        getUser().then(resolve).catch(reject);
    });
}