import type { Beneficiary } from "../models/types/Beneficiary.type";

interface TableRowProps {
    beneficiary: Beneficiary;
    onEdit: (b: Beneficiary) => void;
    onDelete: (documentNumber: string) => void;
}

export const TableRow: React.FC<TableRowProps> = ({ beneficiary, onEdit, onDelete }) => {

    const statusColor = beneficiary.statusDocument === "Activo"
        ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";

    const handleDelete = () => {
        if (window.confirm(`¿Estás seguro de eliminar al beneficiario ${beneficiary.firstName} ${beneficiary.lastName}?`)) {
            onDelete(beneficiary.documentNumber);
        }
    };

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {beneficiary.firstName} {beneficiary.lastName}
            </td>

            <td className="px-2 py-4 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-blue-500">
                        location_on
                    </span>
                    {beneficiary.country}
                </div>
            </td>

            <td className="px-6 py-4 text-sm font-medium text-center text-gray-700">
                {beneficiary.identityDocumentAbbreviation}
            </td>

            <td className="px-6 py-4 text-sm text-center text-gray-700">
                {beneficiary.documentNumber}
            </td>


            <td className="px-6 py-4 text-center">
                <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
                >
                    {beneficiary.statusDocument}
                </span>
            </td>

            <td className="px-6 py-4 text-center">
                <div className="flex justify-center gap-2">
                    <button className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                        onClick={() => onEdit(beneficiary)}
                    >
                        <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                    <button className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                        onClick={handleDelete}
                    >
                        <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                </div>
            </td>
        </tr>
    )
}