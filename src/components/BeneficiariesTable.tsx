import { useEffect, useState } from "react";
import { TableRow } from "./TableRow";
import type { Beneficiary } from "../types/Beneficiary.type";
import { getBeneficiariesWithTheirDocumentsInfo, searchBeneficiary } from "../api/services/Beneficiaries.api";
import { mapBeneficiaryApiToBeneficiary } from "../api/mappers/Beneficiary.mapper";
import type { StatusFilter } from "../constants/Status.options";
import { mapStatusFilterToIsActive } from "../api/mappers/StatusFilter,mapper";

interface BeneficiariesTableProps {
    statusFilter: StatusFilter;
    countryFilter: string;
    searchTerm: string;
    onEdit: (b: Beneficiary) => void;
    onDelete: (documentNumber: string) => void;
}

export const BeneficiariesTable = ({ statusFilter, countryFilter, searchTerm, onEdit, onDelete }: BeneficiariesTableProps) => {

    const headers = [
        { label: "Beneficiario", align: "text-left" },
        { label: "País", align: "text-left" },
        { label: "Tipo Doc.", align: "text-center" },
        { label: "N° Documento", align: "text-center" },
        { label: "Estado", align: "text-center" },
        { label: "Acciones", align: "text-center" },
    ]

    const [data, setData] = useState<Beneficiary[]>([]);
    const [isLoading, setIsLoading] = useState(false);


    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            try {

                const isActive = mapStatusFilterToIsActive(statusFilter);

                if (searchTerm.trim()) {
                    const apiData = await searchBeneficiary(
                        searchTerm,
                        isActive,
                        countryFilter
                    );
                    const mapped = apiData.map(mapBeneficiaryApiToBeneficiary);
                    setData(mapped);
                } else {

                    const apiData = await getBeneficiariesWithTheirDocumentsInfo(isActive, countryFilter);

                    const mapped = apiData.map(mapBeneficiaryApiToBeneficiary);
                    setData(mapped);
                }
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();

    }, [statusFilter, countryFilter, searchTerm]);

    if (isLoading) {
        return <span>Cargando...</span>;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-300 overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 border-b border-gray-300">
                    <tr>
                        {headers.map(({ label, align }) => (
                            <th
                                key={label}
                                className={`px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide ${align}`}
                            >
                                {label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {data.map((b) => (
                        <TableRow key={b.documentNumber} beneficiary={b} onEdit={onEdit} onDelete={onDelete} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}