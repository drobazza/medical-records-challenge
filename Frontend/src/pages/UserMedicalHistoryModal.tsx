import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  CircularProgress,
  Button,
  Stack
} from "@mui/material";

import { toast } from "react-toastify";

import * as api from "../api/medicalHistoryApi";

import MedicalHistoryList from "../components/MedicalHistoryList";
import MedicalHistoryForm from "../components/MedicalHistoryForm";
import ConfirmDialog from "../components/ConfirmDialog";

interface Props {
  open: boolean;
  onClose: () => void;
  userId: number;
  name: string;
  email: string;
}

export default function UserMedicalHistoryModal({
  open,
  onClose,
  userId,
  name,
  email,
}: Props) {

  const [data, setData] = useState<any[]>([]);

  const [dataSelect, setDataSelect] = useState<any | null>(null);

  const [loading, setLoading] = useState(false);

  const [editing, setEditing] = useState(false);

  const [addNew, setAddNew] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);

  const load = async () => {
    setLoading(true);

    try {
      const res = await api.getByUser(userId);

      setData(res || []);

    } catch {
      toast.error("Error cargando historial");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      load();
    }
  }, [userId, open]);

  const handleSave = async (form: any) => {
    try {

      form.userId = userId;

      if (editing && dataSelect?.id) {

        await api.update(dataSelect.id, form);

        toast.success("Actualizado correctamente");

      } else {

        await api.create(form);

        toast.success("Creado correctamente");
      }

      resetStates();

      load();

    } catch {
      toast.error("Error guardando");
    }
  };

  const resetStates = () => {
    setEditing(false);
    setAddNew(false);
    setDataSelect(null);
  };

  const onCancel = () => {
    resetStates();
  };

  const onEdit = (item: any) => {
    setDataSelect(item);
    setEditing(true);
  };

  const onDelete = (item: any) => {
    setDataSelect(item);
    setConfirmOpen(true);
  };

  const handleDelete = async () => {

    if (!dataSelect?.id) return;

    try {

      await api.remove(dataSelect.id);

      toast.success("Eliminado");

      setConfirmOpen(false);

      setDataSelect(null);

      load();

    } catch {
      toast.error("Error eliminando");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>
        Historial Médico - Nombre: {name} | Email: {email}
      </DialogTitle>

      <DialogContent>

        {loading ? (
          <CircularProgress />
        ) : (
          <>

            <Stack spacing={2} mt={2}>

              {!editing && !addNew && (
                <>
                  <Button
                    variant="contained"
                    onClick={() => setAddNew(true)}
                  >
                    Crear
                  </Button>

                  <MedicalHistoryList
                    data={data}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </>
              )}

              {(editing || addNew) && (
                <MedicalHistoryForm
                  initialData={dataSelect || undefined}
                  onSubmit={handleSave}
                  onCancel={onCancel}
                />
              )}

              <ConfirmDialog
                open={confirmOpen}
                onConfirm={handleDelete}
                onCancel={() => setConfirmOpen(false)}
              />

            </Stack>

          </>
        )}

      </DialogContent>
    </Dialog>
  );
}