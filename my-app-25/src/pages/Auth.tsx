import { Button, Input, Paper } from "@mui/material"
import { StyledAuth } from "../styled/StyledAuth"
import { useCallback, useState } from "react"
import { useAppState } from "../context/AppStateContext"
import { doLogin } from "../api/login"

export const Auth = () => {
    const [inProgress, setInProgress] = useState(false);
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
        if (login.length > 3 && password.length > 3) {
            setInProgress(true);
            doLogin({ login, password })
                .then(setLoggedUser)
                .catch(console.error)
                .finally(() => {
                    setInProgress(false);
                });
        }

    }, [login, password, setLoggedUser, setInProgress])

    return <StyledAuth>
        <Paper sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px',
            paddingTop: '20px',
            width: '250px',
        }}>
            <Input
                onKeyUp={handleLogin}
                placeholder="Login"
            />
            <Input
                type="password"
                onKeyUp={handlePassword}
                placeholder="Password"
            />
            <Button
                disabled={inProgress}
                onClick={handleLoginButton}
            >LOG IN
            </Button>
        </Paper>
    </StyledAuth>
}