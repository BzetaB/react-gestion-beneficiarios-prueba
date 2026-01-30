import type { BeneficiaryApi, createBeneficiaryFormValues } from "../models/schemas/Beneficiary.schema";
import type { Beneficiary } from "../models/types/Beneficiary.type";

export const mapBeneficiaryApiToBeneficiary = (
  apiModel: BeneficiaryApi
): Beneficiary => ({
  firstName: apiModel.firstName,
  lastName: apiModel.lastName,
  country: apiModel.country,
  identityDocumentAbbreviation: apiModel.identityDocument,
  documentNumber: apiModel.documentNumber,
  statusDocument: apiModel.isActive ? "Activo" : "Inactivo",
});


export const mapBeneficiaryFormToApiPayload = (formValues: createBeneficiaryFormValues) => ({
  firstName: formValues.firstName,
  lastName: formValues.lastName,
  identityDocumentAbbreviation: formValues.identityDocumentAbbreviation,
  documentNumber: formValues.documentNumber,
  birthDate: formValues.birthDate,
  gender: formValues.gender,
});