import { useState } from "react";

export default function usePagination(data, itemsPerPage = 5) {
  const [page, setPage] = useState(1);

  const start = (page - 1) * itemsPerPage;
  const paginatedData = data.slice(start, start + itemsPerPage);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return {
    paginatedData,
    page,
    totalPages,
    setPage,
  };
}
