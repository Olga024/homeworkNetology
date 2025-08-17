import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import React, { useCallback } from "react";
import { useAppState } from "../context/AppStateContext";
export type TUserProfileDialogProps = {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
}
export const UserProfileDialog: React.FC<TUserProfileDialogProps> = ({
    isOpen,
    setIsOpen
}) => {
    const { loggedUser } = useAppState();

    const handleClose = useCallback(() => {
        setIsOpen(false);
    }, [setIsOpen]);

    return (<Dialog
        open={isOpen}
        onClose={handleClose}
    >
        <DialogTitle>
            {"Profile Info"}
        </DialogTitle>
        <DialogContent
            sx={{
                width: '250px',
            }}>
            <DialogContentText
                sx={{
                    color: '#0b0000fd',
                }}>
                {loggedUser?.login}
            </DialogContentText>
        </DialogContent>
        <DialogActions>
            <Button onClick={handleClose} autoFocus>
                OK
            </Button>
        </DialogActions>
    </Dialog>
    );
}