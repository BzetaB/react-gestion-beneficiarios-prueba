import type React from "react";

export interface SelectOption {
    value: string;
    label: string;
}

interface SelectButtonProps
    extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options: readonly SelectOption[];
    value: string;
}


export const SelectButton:React.FC<SelectButtonProps> = ({
    options,
    value,
    ...props
}) => {
    return (
        <div className="relative w-full">
            <select
                value={value}
                className="appearance-none w-full h-10 rounded-lg bg-gray-300 
                px-4 pr-10 mr-2 text-sm font-medium text-black focus:outline-none cursor-pointer"
                {...props}
            >
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        className="text-black font-medium"
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            <span className="material-symbols-outlined absolute right-2 text-blue-500 top-1/2 -translate-y-1/2 pointer-events-none">
                expand_more
            </span>
        </div>
    )

}