export const baseTheme = {
    components: {
        MuiCssBaseline: {
            styleOverrides: () => ({
                html: {
                    margin: '0px',
                    padding: '0px',
                    width: '100%',
                    height: '100%',
                },
                body: {
                    margin: '0px',
                    padding: '0px',
                    width: '100%',
                    height: '100%',
                },
                '#root': {
                    width: '100%',
                    height: '100%',
                },
            }),
        },
    },
};