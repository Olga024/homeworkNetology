import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useCallback, useState } from 'react';
import { StyledForm } from '../styled/StyledForm';
import { Button } from '@mui/material';
import { useAppStateContext } from '../context/AppState';

const MIN_INPUT_VALUE = 1;

export const Auth = () => {
  const [login, setLogin] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const { setloggedUser } = useAppStateContext();

  const handleLoginInput = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // @ts-expect-error
    setLogin(e.target.value);
  }, [setLogin]);

  const handlePasswordInput = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    // @ts-expect-error
    setPassword(e.target.value);
  }, [setPassword]);

  const handleClickShowPassword = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, [setShowPassword]);

  const handleClickLoginButton = useCallback(() => {
    if (login.length > MIN_INPUT_VALUE && password.length > MIN_INPUT_VALUE) {
      setloggedUser({
        id: '1',
        login,
      })
    }
  }, [login, password, setloggedUser]);

  return <StyledForm>
    <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
      <InputLabel htmlFor="outlined-adornment-login">Login</InputLabel>
      <OutlinedInput
        id="outlined-adornment-login"
        type='text'
        label="Login"
        onKeyUp={handleLoginInput}
        error={login.length < MIN_INPUT_VALUE}
      />
    </FormControl>

    <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
      <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
      <OutlinedInput
        id="outlined-adornment-password"
        type={showPassword ? 'text' : 'password'}
        onKeyUp={handlePasswordInput}
        error={password.length < MIN_INPUT_VALUE}
        endAdornment={
          <InputAdornment position="end">
            <IconButton
              aria-label={
                showPassword ? 'hide the password' : 'display the password'
              }
              onClick={handleClickShowPassword}
              //onMouseDown={handleMouseDownPassword}
              //onMouseUp={handleMouseUpPassword}
              edge="end"
            >
              {showPassword ? <Visibility /> : <VisibilityOff />}
            </IconButton>
          </InputAdornment>
        }
        label="Password"
      />
    </FormControl>
    <Button
      variant="outlined"
      onClick={handleClickLoginButton}
    >LOGIN</Button>
  </StyledForm>
}
