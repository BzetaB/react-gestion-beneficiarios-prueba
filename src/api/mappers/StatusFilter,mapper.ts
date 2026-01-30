import type { StatusFilter } from "../../constants/Status.options";

export const mapStatusFilterToIsActive = (
  filter: StatusFilter
): boolean | undefined => {
  if (filter === "activo") return true;
  if (filter === "inactivo") return false;
  return undefined; // all
};