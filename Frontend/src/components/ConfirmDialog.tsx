import {
  Dialog, DialogTitle, DialogContent,
  DialogActions, Button
} from "@mui/material";

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ open, onConfirm, onCancel }: Props) {
  return (
    <Dialog open={open}>
      <DialogTitle>Confirmar</DialogTitle>
      <DialogContent>¿Eliminar historial?</DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancelar</Button>
        <Button color="error" onClick={onConfirm}>Eliminar</Button>
      </DialogActions>
    </Dialog>
  );
}