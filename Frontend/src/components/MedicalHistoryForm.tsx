import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { MedicalHistory } from "../types/MedicalHistory";
import * as yup from "yup";

import {
  TextField,
  Button,
  Box,
  Stack
} from "@mui/material";

const schema = yup.object().shape({
  chronicConditions: yup.string().required("Requerido"),
  allergies: yup.string().required("Requerido"),
  pastSurgeries: yup.string(),
  familyHistory: yup.string(),
  notes: yup.string().max(500, "Máx 500 caracteres"),
});

interface Props {
  initialData?: MedicalHistory;
  onSubmit: (data: MedicalHistory) => void;
  onCancel: () => void;
}

export default function MedicalHistoryForm({ initialData, onSubmit, onCancel }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MedicalHistory>({
    resolver: yupResolver(schema),
    defaultValues: initialData,
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
      <Stack spacing={2}>

        <TextField
          label="Enfermedades crónicas"
          {...register("chronicConditions")}
          error={!!errors.chronicConditions}
          helperText={errors.chronicConditions?.message}
        />

        <TextField
          label="Alergias"
          {...register("allergies")}
          error={!!errors.allergies}
          helperText={errors.allergies?.message}
        />

        <TextField
          label="Cirugías previas"
          {...register("pastSurgeries")}
        />

        <TextField
          label="Antecedentes familiares"
          {...register("familyHistory")}
        />

        <TextField
          label="Notas"
          multiline
          rows={3}
          {...register("notes")}
          error={!!errors.notes}
          helperText={errors.notes?.message}
        />


        <Button variant="contained" type="submit">
          Guardar
        </Button>


        <Button 
            variant="outlined" 
            color="inherit" 
            type="button" 
            onClick={onCancel}
          >
            Cancelar
          </Button>
      </Stack>
    </Box>
  );
}