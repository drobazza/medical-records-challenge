export interface MedicalHistory {
  id?: number;
  userId: number;
  chronicConditions: string;
  allergies: string;
  pastSurgeries: string;
  familyHistory: string;
  notes: string;
}