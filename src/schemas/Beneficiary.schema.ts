import z from "zod";
import type { DocumentInfo } from "../types/IdentityDocument.type";

const genders = ["M", "F"] as const;

export const beneficiaryApiSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  documentNumber: z.string(),
  identityDocument: z.string(),
  country: z.string(),
  isActive: z.boolean(),
});

export type BeneficiaryApi = z.infer<typeof beneficiaryApiSchema>;


export const createBeneficiaryFormSchema = (documentDetails: Record<string, DocumentInfo>) => z
  .object({
    firstName: z.string().min(1, "El nombre es obligatorio"),
    lastName: z.string().min(1, "El apellido es obligatorio"),
    identityDocumentAbbreviation: z.string().min(1, "Seleccione un documento"),
    documentNumber: z.string().min(1, "El número de documento es obligatorio"),
    birthDate: z
      .string()
      .refine((date) => !isNaN(Date.parse(date)), "Fecha inválida"),
    gender: z.enum([genders[0], genders[1]], {
      message: "Seleccione un género",
    }),
    country: z.string().min(1, "Seleccione un país"),
  })
  .superRefine((data, ctx) => {

    const { identityDocumentAbbreviation, documentNumber } = data as any;

    if (!identityDocumentAbbreviation || !documentNumber) return;

    const docInfo = documentDetails[identityDocumentAbbreviation];

    if (!docInfo) return;

    // Validar longitud
    if (documentNumber.length !== docInfo.length) {
      ctx.addIssue({
        path: ["documentNumber"],
        message: `El número de documento debe tener ${docInfo.length} caracteres`,
        code: "custom",
      });
    }

    // Validar solo números si aplica
    if (docInfo.isNumeric && /\D/.test(documentNumber)) {
      ctx.addIssue({
        path: ["documentNumber"],
        message: "El número de documento debe contener solo dígitos",
        code: "custom",
      });
    }
  });

export type createBeneficiaryFormValues = z.infer<ReturnType<
  typeof createBeneficiaryFormSchema>>;


export const updatedBeneficiaryFormSchema = (documentDetails: Record<string, DocumentInfo>) => 
  z.object({
    firstName: z.string().min(1, "El nombre es obligatorio").optional(),
    lastName: z.string().min(1, "El apellido es obligatorio").optional(),
    identityDocumentAbbreviation: z.string().min(1, "Seleccione un documento").optional(),
    documentNumber: z.string().min(1, "El número de documento es obligatorio").optional(),
    birthDate: z
      .string()
      .refine((date) => !isNaN(Date.parse(date)), "Fecha inválida")
      .optional(),
    gender: z.enum([genders[0], genders[1]], {
      message: "Seleccione un género",
    }).optional(),
    country: z.string().min(1, "Seleccione un país").optional(),
  })
  .superRefine((data, ctx) => {
    const { identityDocumentAbbreviation, documentNumber } = data;

    // Solo validar si ambos campos están presentes
    if (!identityDocumentAbbreviation || !documentNumber) return;

    const docInfo = documentDetails[identityDocumentAbbreviation];
    if (!docInfo) return;

    if (documentNumber.length !== docInfo.length) {
      ctx.addIssue({
        path: ["documentNumber"],
        message: `El número de documento debe tener ${docInfo.length} caracteres`,
        code: "custom",
      });
    }

    if (docInfo.isNumeric && /\D/.test(documentNumber)) {
      ctx.addIssue({
        path: ["documentNumber"],
        message: "El número de documento debe contener solo dígitos",
        code: "custom",
      });
    }
  });

export type updateBeneficiaryFormValues = z.infer<ReturnType<typeof updatedBeneficiaryFormSchema>>;
