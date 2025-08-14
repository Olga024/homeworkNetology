import React from 'react';
import {
  StyledAppWrapper,
} from './styled';
import { Auth } from './pages/Auth';
import { useAppStateContext } from './context/AppState';
import { Search } from './pages/Search';

function App() {
  const { loggedUser } = useAppStateContext();

  /*
  const appContext = useAppStateContext();
  const loggedUser = appContext.loggedUser;
  const setLoggedUser = appContext.setLoggedUser;
  */
  return (
    <StyledAppWrapper>
      {loggedUser
        ? <Search />
        : <Auth />
      }
    </StyledAppWrapper>
  );
}

export default App;
