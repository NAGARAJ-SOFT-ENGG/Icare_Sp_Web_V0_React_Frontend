import { useContext } from "react";
import { SearchContext } from "@context";

// Helper to access nested object values using a path string like "patient.name"
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
};

export const useGlobalSearch = (data, keys) => {
  const { searchQuery } = useContext(SearchContext);

  if (!searchQuery) return data;

  return data.filter((item) =>
    keys.some((key) => {
      const value = getNestedValue(item, key);
      return value?.toString().toLowerCase().includes(searchQuery.toLowerCase());
    })
  );
};
