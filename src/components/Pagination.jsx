import React from 'react';

export default function Pagination({ page, setPage, max }) {
  return (
    <div className="d-flex gap-2 justify-content-center mt-3">
      <button
        className="btn btn-secondary"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span className="text-light align-self-center">Page {page}</span>

      <button
        className="btn btn-secondary"
        disabled={page === max}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>
    </div>
  );
}
