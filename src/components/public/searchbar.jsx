import React, { useContext } from "react";
import { FaSearch } from "react-icons/fa";
import { SearchContext } from "@context";

export const SearchBar = () => {
  
  const { searchQuery, setSearchQuery } = useContext(SearchContext);

  return (
    <div className="relative sm:w-100 md:w-100 me-5">
      <FaSearch className="absolute top-2.5 left-3 text-gray-400" />
      <input
        type="text"
        placeholder="Search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-10 pr-10 py-2  rounded-md font-secondary focus:outline-none focus:ring-1 focus:ring-primary"
      />
    </div>
  );
};
