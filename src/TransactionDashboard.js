import React from 'react'
import { useTransactions } from './TransactionContext'

export const TransactionDashboard = () => {
    const {
    loading,
    error,
    search,
    setSearch,
    sortOrder,
    setSortOrder,
    page,
    setPage,
    PAGE_SIZE,
    filtered,
    paginated,
  } = useTransactions();

   if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Transaction Dashboard</h1>

      <div className="flex gap-4 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Search by User ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() =>
            setSortOrder(sortOrder === "asc" ? "desc" : "asc")
          }
        >
          Sort by Total ({sortOrder})
        </button>
      </div>

      {paginated.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">User ID</th>
              <th className="p-2 border">Total</th>
              <th className="p-2 border">Discounted Total</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((t) => (
              <tr key={t.id} className="text-center">
                <td className="border p-2">{t.id}</td>
                <td className="border p-2">{t.userId}</td>
                <td className="border p-2">${t.total}</td>
                <td className="border p-2">${t.discountedTotal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="flex justify-between items-center mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>
        <p>Page {page}</p>
        <button
          disabled={page * PAGE_SIZE >= filtered.length}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}