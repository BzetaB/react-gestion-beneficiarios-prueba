import { useEffect, useState } from "react";
import type { SelectOption } from "../components/UI/SelectButton";
import { getAllIdentityDocuments } from "../api/services/IdentityDocument.api";
import type { AllIdentityDocumentApi } from "../schemas/IdentityDocument.schema";

export interface CountryDocumentsMap {
  [country: string]: string[];
}

interface UseActiveIdentityDocumentsResult {
  countryOptions: SelectOption[];
  countryDocumentsMap: CountryDocumentsMap;
  allDocuments: AllIdentityDocumentApi[];
  loading: boolean;
  error: string | null;
}

export const useActiveIdentityDocuments =
  (): UseActiveIdentityDocumentsResult => {
    const [countryOptions, setCountryOptions] = useState<SelectOption[]>([]);
    const [countryDocumentsMap, setCountryDocumentsMap] =
      useState<CountryDocumentsMap>({});
    const [allDocuments, setAllDocuments] = useState<AllIdentityDocumentApi[]>(
      [],
    );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
          const identityDocs = await getAllIdentityDocuments(true);

          setAllDocuments(identityDocs);

          const countriesMap: CountryDocumentsMap = {};

          identityDocs.forEach((doc) => {
            if (!countriesMap[doc.country]) countriesMap[doc.country] = [];

            countriesMap[doc.country].push(doc.abbreviation);
          });
          setCountryDocumentsMap(countriesMap);

          const options: SelectOption[] = Object.keys(countriesMap).map(
            (country) => ({
              value: country,
              label: country,
            }),
          );
          setCountryOptions(options);
          
        } catch (err) {
          console.error(err);
          setError("No se pudieron cargar los documentos de identidad.");
        } finally {
          setLoading(false);
        }
      };

      fetchData();
    }, []);

    return {
      countryOptions,
      countryDocumentsMap,
      allDocuments,
      loading,
      error,
    };
  };
