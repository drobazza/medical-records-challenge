
import type { MedicalHistory } from "../types/MedicalHistory";

const BASE_URL = "http://localhost:8080/api";

export const getByUser = async (userId: number): Promise<MedicalHistory> => {
  const res = await fetch(`${BASE_URL}/medical-history/users/${userId}`);

 // await new Promise(resolve => setTimeout(resolve, 3000));

  if (!res.ok) throw new Error("Error fetching medical history");
  return res.json();
};

export const create = async (data: MedicalHistory) => {
  const res = await fetch(`${BASE_URL}/medical-history`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error creating");
  return res.json();
};

export const update = async (id: number, data: MedicalHistory) => {
  const res = await fetch(`${BASE_URL}/medical-history/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Error updating");
  return res.json();
};

export const remove = async (id: number) => {
  const res = await fetch(`${BASE_URL}/medical-history/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Error deleting");
};