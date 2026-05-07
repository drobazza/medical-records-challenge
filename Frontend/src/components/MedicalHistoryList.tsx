import type { MedicalHistory } from "../types/MedicalHistory";
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, Button, Stack
} from "@mui/material";

interface Props {
  data: MedicalHistory[]; 
  onEdit: (item: any) => void;
  onDelete: (item: any) => void;
}

export default function MedicalHistoryList({ data, onEdit, onDelete }: Props) {

  if (!data || data.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '20px' }}>No hay historial disponible</p>;
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Enfermedades</TableCell>
          <TableCell>Alergias</TableCell>
          <TableCell>Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((history) => (
          <TableRow key={history.id}> 
            <TableCell>{history.chronicConditions}</TableCell>
            <TableCell>{history.allergies}</TableCell>
            <TableCell>
              <Stack direction="row" spacing={1}>
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={() => onEdit(history)}
                >
                  Editar
                </Button>
                <Button 
                  variant="outlined" 
                  color="error" 
                  size="small" 
                  onClick={() => onDelete(history)}
                >
                  Eliminar
                </Button>
              </Stack>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}