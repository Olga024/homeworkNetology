import styled from "@emotion/styled";

export const StyledApp = styled('div')(({ theme }) => ({
    width: '100%',
    height: '100%',
    // @ts-expect-error
    backgroundColor: theme.palette.mode == 'light' ? '#b5e3f1':'#393956',
}));