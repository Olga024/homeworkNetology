import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useAppStateContext } from "./context/AppState";
import { Auth } from "./pages/Auth";
import { Search } from "./pages/Search";
import { CssBaseline } from "@mui/material";

const customTheme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          width: '100%',
          height: '100%',
        },
        body: {
          width: '100%',
          height: '100%',
        },
        '#root': {
          width: '100%',
          height: '100%',
        },
      }
    }
  }
});

const App = () => {
  const { loggedUser } = useAppStateContext();

  return <ThemeProvider theme={customTheme}>
    <CssBaseline />
    {(!loggedUser)
      ? <Auth />
      : <Search />}
  </ThemeProvider>;
}

export default App;
