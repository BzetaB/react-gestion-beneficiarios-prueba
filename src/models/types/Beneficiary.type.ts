export interface Beneficiary {
  firstName: string;
  lastName: string;
  country: string;
  identityDocumentAbbreviation: string;
  documentNumber: string;  
  birthDate?: string; // formato YYYY-MM-DD
  gender?: "M" | "F";
  statusDocument: "Activo" | "Inactivo";
}