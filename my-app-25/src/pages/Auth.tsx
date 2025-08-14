import { Button, Input } from "@mui/material"
import { StyledAuth } from "../styled/StyledAuth"
import { useCallback, useState } from "react"
import { useAppState } from "../context/AppStateContext"

export const Auth = () => {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const { setLoggedUser } = useAppState();

    const handleLogin = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        setLogin(e.target.value);
    }, [setLogin]);

    const handlePassword = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        setPassword(e.target.value);
    }, [setPassword]);

    const handleLoginButton = useCallback(() => {
        if (login.length>3 && password.length>3){
            setLoggedUser({
                id: '1',
                name: login,
                email: `${login}@gmail.com`
            })
        }

    }, [login, password, setLoggedUser])

    return <StyledAuth>
        <Input
            onKeyUp={handleLogin}
        />
        <Input
            type="password"
            onKeyUp={handlePassword}
        />
        <Button
            onClick={handleLoginButton}
        >LOG IN
        </Button>
    </StyledAuth>
}