import z from "zod";
import {
  beneficiaryApiSchema,
  updatedBeneficiaryFormSchema,
  type BeneficiaryApi,
  type createBeneficiaryFormValues,
  type updateBeneficiaryFormValues,
} from "../models/schemas/Beneficiary.schema";
import { api } from "./config/Axios.config";
import { mapBeneficiaryFormToApiPayload } from "./../mappers/Beneficiary.mapper";

export const getBeneficiariesWithTheirDocumentsInfo = async (
  isActive?: boolean,
  country?: string,
): Promise<BeneficiaryApi[]> => {
  const response = await api.get("/api/Beneficiaries/documents", {
    params: {
      ...(isActive !== undefined && { isActive }),
      ...(country && country !== "all" && { country }),
    },
  });

  const parsed = z.array(beneficiaryApiSchema).parse(response.data);

  return parsed;
};

export const createBeneficiary = async (
  formValues: createBeneficiaryFormValues,
): Promise<{ message: string }> => {
  const payload = mapBeneficiaryFormToApiPayload(formValues);

  const response = await api.post("api/Beneficiaries", payload);

  const parsed = z.object({ message: z.string() }).parse(response.data);

  return parsed;
};

export const updatedBeneficiary = async (
  documentNumber: string,
  body: updateBeneficiaryFormValues,
): Promise<{ message: string }> => {
  const payload = updatedBeneficiaryFormSchema({} as any).parse(body);

  const response = await api.patch(
    `/api/Beneficiaries/${documentNumber}`,
    payload,
  );

  const parsed = z.object({ message: z.string() }).parse(response.data);

  return parsed;
};

export const deleteBeneficiary = async (
  documentNumber: string,
): Promise<string> => {
  const response = await api.delete(`/api/Beneficiaries/${documentNumber}`);

  const parsed = z.string().parse(response.data);

  return parsed;
};

export const searchBeneficiary = async (
  searchTerm: string,
  isActive?: boolean | null,
  country?: string,
): Promise<BeneficiaryApi[]> => {
  const params = new URLSearchParams();

  if (searchTerm) params.append("searchTerm", searchTerm);
  if (isActive !== null && isActive !== undefined)
    params.append("isActive", String(isActive));
  if (country && country !== "all") params.append("country", country);

  const response = await api.get(
    `/api/Beneficiaries/search?${params.toString()}`,
  );

  const parsed = z.array(beneficiaryApiSchema).parse(response.data);

  return parsed;
};
