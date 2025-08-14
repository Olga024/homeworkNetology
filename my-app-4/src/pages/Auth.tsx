import { Button, TextField } from "@mui/material"
import { StyledAuth } from "../styled/StyledAuth"
import { useCallback, useState } from "react"
import { useAppStateContext } from "../context/AppState"

export const Auth = () => {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")

    const { setLoggedUser } = useAppStateContext()

    const handleLogin = useCallback((event: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        const value = event.target.value;
        setLogin(value)
    }, [setLogin])

    // @ts-expect-error
    const handlePassword = useCallback(({ target: { value } }: React.KeyboardEvent<HTMLInputElement>) => {
        setPassword(value);
    }, [setPassword])


    const handleLoginButton = useCallback(() => {
        if (login.length > 3 && password.length > 3) {
            setLoggedUser({
                id : 1,
                login: login,
             })
        }
    }, [login, password, setLoggedUser])

    return <StyledAuth>
        <TextField
            id="standard-login-input"
            label="Login"
            variant="standard"
            sx={{
                marginBottom: 2,
            }}
            slotProps={{
                htmlInput: {
                    onKeyUp: handleLogin
                }
            }}

        />
        <TextField
            id="standard-password-input"
            label="Password"
            type="password"
            autoComplete="current-password"
            variant="standard"
            sx={{
                marginBottom: 2,
            }}
            onKeyUp={handlePassword}
        />
        <Button
            variant="contained"
            onClick={handleLoginButton}
        >LOGIN</Button>
    </StyledAuth>
}