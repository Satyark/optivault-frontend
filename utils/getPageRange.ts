export const getPageRange = (currentPage : number, totalPages: number) => {
    let start = Math.max(currentPage - 1, 0);
    let end = start + 3;
  
    if (end > totalPages) {
      end = totalPages;
      start = Math.max(end - 3, 0);
    }
  
    // Now return 1-based page numbers
    return Array.from({ length: end - start }, (_, i) => start + i + 1);
  };