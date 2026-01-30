import { z } from "zod";
import { api } from "./config/Axios.config";
import { allIdentityDocumentApiSchema, type AllIdentityDocumentApi } from "../models/schemas/IdentityDocument.schema";

export const getAllIdentityDocuments = async (

  isActive? : boolean
  
): Promise<AllIdentityDocumentApi[]> => {

  const response = await api.get("/api/IdentityDocuments/identity-documents", {
    params : {
      
      ...(isActive !== undefined && { isActive }),
    }
  });

  const parsed = z.array(allIdentityDocumentApiSchema).parse(response.data);

  return parsed;
};