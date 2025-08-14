import React from 'react';
import { StyledApp } from './styled/StyledApp';
import { Auth } from './pages/Auth';
import { useAppStateContext } from './context/AppState';
import { Search } from './pages/Search';

function App() {
  const state = useAppStateContext();

  return <StyledApp>
    {state.loggedUser
      ? <Search />
      : <Auth />}
  </StyledApp>;
}

export default App;
