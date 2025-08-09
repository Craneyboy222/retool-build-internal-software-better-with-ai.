import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import { usePagination, DOTS } from './usePagination';
import 'tailwindcss/tailwind.css';

type PaginationProps = {
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  onPageChange
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <ul className="flex items-center">
      <li
        className={`cursor-pointer ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={onPrevious}
        aria-label="Previous Page"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </li>
      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return <li key={idx} className="dots">&#8230;</li>;
        }

        return (
          <li
            key={idx}
            className={`cursor-pointer ${pageNumber === currentPage ? 'selected' : ''}`}
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={`cursor-pointer ${currentPage === paginationRange.length ? 'disabled' : ''}`}
        onClick={onNext}
        aria-label="Next Page"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </li>
    </ul>
  );
};

export default Pagination;