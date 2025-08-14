import { TextField, Button } from "@mui/material"
import { StyledForm, StyledFormRow } from "../styled"
import { useCallback, useState } from "react"
import { useAppStateContext } from "../context/AppState";

export const Auth = () => {
    const [login, setLogin] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const { setLoggedUser } = useAppStateContext()

    const handleLogin = useCallback(({ target: { value } }: any) => {
        setLogin(value);
    }, [setLogin]);

    const handlePassword = useCallback(({ target: { value } }: any) => {
        setPassword(value);
    }, [setPassword])

    const handleSubmit = useCallback(() => {
        if (login.length > 0 && password.length > 0) {
            setLoggedUser({
                id: 1,
                login: login,
                password: password,
            });
        }
    }, [login, password, setLoggedUser]);

    return <StyledForm>
        <StyledFormRow>
            <TextField
                id="outlined-basic"
                label="LOGIN"
                variant="outlined"
                onKeyUp={handleLogin}
            />
        </StyledFormRow>
        <StyledFormRow>
            <TextField
                id="outlined-basic"
                label="PASSWORD"
                variant="outlined"
                type="password"
                onKeyUp={ handlePassword}
            />
        </StyledFormRow>
        <StyledFormRow>
            <Button
                variant="outlined"
                onClick={handleSubmit}
            >
                LOGIN
            </Button>
        </StyledFormRow>
    </StyledForm>
}
