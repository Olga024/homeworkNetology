import { getRandomBetween } from "../utils";
import { TUser } from "./types";

const LOGIN_STORAGE_KEY = 'myapp';

let debounceGetUser: NodeJS.Timeout;
export const getUser = () => {
    clearInterval(debounceGetUser);
    const delay = getRandomBetween(5, 15);
    return new Promise<TUser | null>((resolve) => {
        debounceGetUser = setTimeout(() => {
            const storedData = localStorage.getItem(LOGIN_STORAGE_KEY);
            let currentUser = storedData ? JSON.parse(storedData) : null;
            resolve(currentUser);
        }, delay * 100);
    });
}

let debounceDoLogin: NodeJS.Timeout;
export const doLogin = ({ login, password }: { login: string; password: string; }) => {
    return new Promise<TUser | null>((resolve, reject) => {
        clearInterval(debounceDoLogin);
        const delay = getRandomBetween(5, 15);
        debounceDoLogin = setTimeout(() => {
            const newUser = {
                id: 1,
                login,
                email: `${login}@myapp.local`
            }

            localStorage.setItem(LOGIN_STORAGE_KEY, JSON.stringify(newUser));

            getUser().then(resolve).catch(reject);
        }, delay * 100);
    });
}

export const doLogout = () => {
    return new Promise<TUser | null>((resolve, reject) => {
        localStorage.clear();

        getUser().then(resolve).catch(reject);
    });
}