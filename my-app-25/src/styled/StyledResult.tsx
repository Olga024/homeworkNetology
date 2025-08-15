import styled from "@emotion/styled";

export const StyledResult = styled('div')(({ theme }) => {
    return {
        width: 'calc(100% - 100px)',
        height: '0px',
        margin: '10px 100px',
        padding: '0px',
        // @ts-expect-error
        borderColor: theme.palette.text.secondary,
        borderWidth: '0px',
        borderStyle: 'solid',
        transition: 'all 0.5s',
        overflow: 'hidden',
        visibility: 'hidden',
    }
});