export const STATUS_OPTIONS = [
  { value: "todos", label: "Estado: Todos" },
  { value: "activo", label: "Activo" },
  { value: "inactivo", label: "Inactivo" },
] as const;

export type StatusFilter = typeof STATUS_OPTIONS[number]["value"];

