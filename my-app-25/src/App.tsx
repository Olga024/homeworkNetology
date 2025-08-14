import { CssBaseline } from '@mui/material';
import { Auth } from './pages/Auth';
import { StyledApp } from './styled/StyledApp';
import { Search } from './pages/Search';
import { useAppState } from './context/AppStateContext';

function App() {
  const state = useAppState();
  return <CssBaseline>
  <StyledApp>
    
    {state.loggedUser
      ? <Search />
      : <Auth />}
  </StyledApp>;
  </CssBaseline>
}

export default App;
