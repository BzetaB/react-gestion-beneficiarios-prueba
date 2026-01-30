import { Controller, useForm } from "react-hook-form";
import { createBeneficiaryFormSchema, type createBeneficiaryFormValues } from "../models/schemas/Beneficiary.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { SelectButton, type SelectOption } from "./UI/SelectButton";
import { useEffect, useMemo, useState } from "react";
import { useActiveIdentityDocuments } from "../hooks/useActiveIdentityDocuments";
import type { DocumentInfo } from "../models/types/IdentityDocument.type";
import { createBeneficiary, updatedBeneficiary } from "../api/Beneficiaries.api";
import type { Beneficiary } from "../models/types/Beneficiary.type";

interface FormProps {
    onSuccess: () => void;
    beneficiary?: Beneficiary | null;
}

export const CreateBeneficiaryForm: React.FC<FormProps> = ({ onSuccess, beneficiary }) => {

    const { countryOptions, countryDocumentsMap, allDocuments } = useActiveIdentityDocuments();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const documentDetails = useMemo(() => {
        const docsMap: Record<string, DocumentInfo> = {};
        allDocuments.forEach((doc) => {
            docsMap[doc.abbreviation] = {
                abbreviation: doc.abbreviation,
                length: doc.length,
                isNumeric: doc.isNumeric
            };
        })
        return docsMap;
    }, [allDocuments]);

    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        watch,
        setValue,
        setError,
        reset,
    } = useForm<createBeneficiaryFormValues>({
        resolver: zodResolver(createBeneficiaryFormSchema(documentDetails)),
        defaultValues: {
            gender: "M",
            country: "",
            identityDocumentAbbreviation: "",
            ...beneficiary && {
                firstName: beneficiary.firstName,
                lastName: beneficiary.lastName,
                country: beneficiary.country,
                identityDocumentAbbreviation: beneficiary.identityDocumentAbbreviation,
                documentNumber: beneficiary.documentNumber,
                birthDate: beneficiary.birthDate,
                gender: beneficiary.gender,
            }
        }
    });

    const selectedCountry = watch("country");
    const selectedDocument = watch("identityDocumentAbbreviation");


    useEffect(() => {
        if (!countryOptions.length) return;
        const defaultCountry = countryOptions[0].value;
        setValue("country", defaultCountry);
        const defaultDocument = countryDocumentsMap[defaultCountry]?.[0] || "";
        setValue("identityDocumentAbbreviation", defaultDocument);
    }, [countryOptions, countryDocumentsMap, setValue]);

    useEffect(() => {
        // Cuando cambia el país, actualizar el documento al primero disponible
        if (selectedCountry && countryDocumentsMap[selectedCountry]) {
            const firstDocument = countryDocumentsMap[selectedCountry][0];
            if (firstDocument && firstDocument !== selectedDocument) {
                setValue("identityDocumentAbbreviation", firstDocument);
            }
        }
    }, [selectedCountry, countryDocumentsMap, setValue])

    useEffect(() => {
        if (beneficiary) {
            reset({
                firstName: beneficiary.firstName,
                lastName: beneficiary.lastName,
                country: beneficiary.country,
                identityDocumentAbbreviation: beneficiary.identityDocumentAbbreviation,
                documentNumber: beneficiary.documentNumber,
                birthDate: beneficiary.birthDate,
                gender: beneficiary.gender,
            });
        }
    }, [beneficiary, reset]);

    const identityDocumentOptions: SelectOption[] = useMemo(() => {
        const docs = countryDocumentsMap[selectedCountry] || [];
        return docs.map((abbreviation) => ({ value: abbreviation, label: abbreviation }));
    }, [selectedCountry, countryDocumentsMap]);

    const effectiveSelectedDocument = selectedDocument || identityDocumentOptions[0]?.value;;

    // Placeholder dinámico
    const documentPlaceholder = useMemo(() => {
        if (!effectiveSelectedDocument) return "Ingrese número de documento";
        const info = documentDetails[effectiveSelectedDocument];
        if (!info) return "Ingrese número de documento";
        const typeInfo = info.isNumeric ? "solo números" : "puede contener letras";
        return `Ingrese ${info.length} caracteres (${typeInfo})`;
    }, [effectiveSelectedDocument, documentDetails]);


    const handleFormSubmit = async (data: createBeneficiaryFormValues) => {
        setIsSubmitting(true);
        try {

            if (beneficiary) {

                // Filtrar solo los campos que han cambiado
                const payload = Object.entries(data).reduce((acc, [key, value]) => {
                    const existingValue = beneficiary[key as keyof typeof beneficiary];

                    if (value !== existingValue && value !== undefined && value !== "") {
                        acc[key as keyof createBeneficiaryFormValues] = value as any;
                    }

                    return acc;
                }, {} as Partial<createBeneficiaryFormValues>);

                if (Object.keys(payload).length === 0) {
                    alert("No hay cambios para actualizar");
                    return;
                }

                const responseUpdate = await updatedBeneficiary(beneficiary.documentNumber, payload);
                alert(responseUpdate.message);

                onSuccess();
            }

            const responseCreate = await createBeneficiary(data);
            alert(responseCreate.message);

            reset();
            onSuccess();

        } catch (error: any) {
            console.error(error);
            // Si la API devuelve un error con message específico
            if (error.response?.data?.message) {
                const apiMessage: string = error.response.data.message;

                // Si el mensaje indica que el número de documento ya existe
                if (apiMessage.toLowerCase().includes("document number")) {
                    setError("documentNumber", { type: "manual", message: apiMessage });
                } else {
                    alert(apiMessage); // Otros errores generales
                }
            } else {
                alert("Ocurrió un error al crear el beneficiario");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">

            {/* First Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Nombre</label>
                <input
                    {...register("firstName")}
                    placeholder="Ingrese su nombre"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                />
                {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                )}
            </div>

            {/* Last Name */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Apellido</label>
                <input
                    {...register("lastName")}
                    placeholder="Ingrese su apellido"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                />
                {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">

                {/* Country */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">País de residencia</label>
                    <Controller
                        name="country"
                        control={control}
                        render={({ field }) => (
                            <SelectButton
                                {...field}
                                value={field.value}
                                options={countryOptions}
                            />
                        )}
                    />
                    {errors.country && (
                        <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>
                    )}
                </div>

                {/* Identity Document */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Documento</label>
                    <Controller
                        name="identityDocumentAbbreviation"
                        control={control}
                        render={({ field }) => (
                            <SelectButton
                                {...field}
                                value={field.value}
                                options={identityDocumentOptions}
                                onChange={(event: React.ChangeEvent<HTMLSelectElement>) => {
                                    const val = event.target.value; // extraemos el valor del select
                                    field.onChange(val); // actualizamos RHF
                                }}
                                disabled={!selectedCountry}
                            />
                        )}
                    />
                    {errors.identityDocumentAbbreviation && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.identityDocumentAbbreviation.message}
                        </p>
                    )}
                </div>
            </div>
            {selectedCountry && (
                <p className="text-sm text-gray-400 mt-1">
                    Filtrado por tipos de documento activos para {selectedCountry}
                </p>
            )}

            {/* Document Number */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Número de Documento</label>
                <input
                    {...register("documentNumber")}
                    placeholder={documentPlaceholder}
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                />
                {errors.documentNumber && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.documentNumber.message}
                    </p>
                )}
            </div>

            {/* Birth Date */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Fecha de Nacimiento</label>
                <input
                    type="date"
                    {...register("birthDate")}
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2"
                />
                {errors.birthDate && (
                    <p className="text-red-500 text-sm mt-1">{errors.birthDate.message}</p>
                )}
            </div>

            {/* Gender */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Género</label>
                <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                        <SelectButton
                            {...field}
                            value={field.value}
                            options={[
                                { value: "F", label: "Femenino" },
                                { value: "M", label: "Masculino" },
                            ]}
                        />
                    )}
                />
                {errors.gender && (
                    <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
                )}
            </div>

            {/* Acciones */}
            <div className="flex justify-end gap-3 pt-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    {isSubmitting ? "Guardando..." : "Guardar Beneficiario"}
                </button>
            </div>
        </form>
    )

};

