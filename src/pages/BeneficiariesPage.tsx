import { useState } from "react";
import { BeneficiariesTable } from "../components/BeneficiariesTable";
import { SelectButton } from "../components/UI/SelectButton";
import { STATUS_OPTIONS } from "../constants/Status.options";
import type { StatusFilter } from "../constants/Status.options";
import { Modal } from "../components/UI/Modal";
import { CreateBeneficiaryForm } from "../components/CreateBeneficiaryForm";
import { useActiveIdentityDocuments } from "../hooks/useActiveIdentityDocuments";
import type { Beneficiary } from "../models/types/Beneficiary.type";
import { deleteBeneficiary } from "../api/Beneficiaries.api";
import { useDebounce } from "../hooks/useDebounce";

export const BeneficiariesPage = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("todos");
    const [countryFilter, setCountryFilter] = useState<string>("all");

    const [searchTerm, setSearchTerm] = useState<string>("");
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const { countryOptions } = useActiveIdentityDocuments();
    const [editingBeneficiary, setEditingBeneficiary] = useState<Beneficiary | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const handleEditBeneficiary = (b: Beneficiary) => {
        setEditingBeneficiary(b);
        setIsModalOpen(true);
    };

    const handleDeleteBeneficiary = async (documentNumber: string) => {
        try {
            const response = await deleteBeneficiary(documentNumber);
            alert(response)
            // Refrescar la tabla después de eliminar
            setRefreshKey(prev => prev + 1);
        } catch (error) {
            console.error("Error al eliminar beneficiario:", error);
            alert("Hubo un error al eliminar el beneficiario");
        }
    };

    return (
        <main className="flex-1 overflow-y-auto">
            <div className="max-w-7xl mx-auto w-full m-4">
                <div className="px-8 py-4">

                    <div className="flex justify-end">
                        <button className="m-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Agregar Beneficiaro
                        </button>
                    </div>

                    <Modal isOpen={isModalOpen} title={editingBeneficiary ? "Editar Beneficiario" : "Agregar Beneficiario"}
                        onClose={() => {
                            setIsModalOpen(false);
                            setEditingBeneficiary(null);
                        }}>
                        <CreateBeneficiaryForm
                            beneficiary={editingBeneficiary}
                            onSuccess={() => {
                                setIsModalOpen(false);
                                setEditingBeneficiary(null);
                                setRefreshKey(prev => prev + 1);
                            }}
                        />
                    </Modal>

                    <div className="flex felx-col gap-4 items-center px-4 py-4 rounded-2xl bg-white border-2 border-gray-200">
                        <div className="flex-1 w-full">
                            <div className="flex w-full items-stretch rounded-lg gap-4">
                                <div className="flex items-center justify-center pl-2 rounded-l-lg">
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                                <input
                                    className="placeholder:text-gray-600 w-full text-lg border-focus:ring-0 focus:outline-none"
                                    placeholder="Buscar beneficiario por nombre o documento de identidad"
                                    value={searchTerm}
                                    onChange={(e)=> setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <SelectButton
                                value={countryFilter}
                                options={[{ value: "all", label: "Países: Todos" }, ...countryOptions]}
                                onChange={(e) => setCountryFilter(e.target.value)}
                            />
                            <SelectButton
                                value={statusFilter}
                                options={STATUS_OPTIONS}
                                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                            />
                        </div>
                    </div>

                </div>

                <div className="px-8 pb-10">
                    <BeneficiariesTable
                        key={refreshKey}
                        statusFilter={statusFilter}
                        countryFilter={countryFilter}
                        searchTerm = {debouncedSearchTerm}
                        onEdit={handleEditBeneficiary}
                        onDelete={handleDeleteBeneficiary} />
                </div>

            </div>
        </main >
    )
}