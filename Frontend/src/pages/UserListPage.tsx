import { useEffect, useState } from "react";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";

import UserMedicalHistoryModal from "./UserMedicalHistoryModal";
import type { User } from "../types/User";
import * as api from "../api/UsersApi";



export default function UserListPage() {

  const [users, setUsers] = useState<User[]>([]);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
     const res = await api.getAllUsers();
     setUsers(res);
  };

  const handleOpenMedicalHistory = (user: User) => {
    setSelectedUser(user);
    setOpenModal(true);
  };

  return (
    <>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Id</TableCell>
            <TableCell>Nombre</TableCell>
            <TableCell>Apellido</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
               <TableCell>{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  onClick={() => handleOpenMedicalHistory(user)}
                >
                  Ver Historial
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedUser && (
        <UserMedicalHistoryModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          userId={selectedUser.id}
          name={selectedUser.name}
          email={selectedUser.email}
        />
      )}
    </>
  );
}