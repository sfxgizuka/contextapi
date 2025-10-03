import React, { createContext, useContext, useEffect, useState } from 'react'

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");
    const [page, setPage] = useState(1);

    const PAGE_SIZE = 5;

    useEffect(
        () => {
            const fetchData = async () => {
                setLoading(true);
                try {
                    const res = await fetch("https://dummyjson.com/carts")
                    const data = await res.json()
                    setTransactions(data.carts)
                } catch (error) {
                    setError("Failed to fetch transactions")
                } finally {
                    setLoading(false)
                }

            }

            fetchData()
        }, []
    );

    const filtered = transactions
        .filter((t) => (search ? t.userId.toString().includes(search.trim()) : true))
        .sort((a, b) => (sortOrder === "asc" ? a.total - b.total : b.total - a.total));

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <TransactionContext.Provider
            value={{
                transactions,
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
            }}
        >
            {children}
        </TransactionContext.Provider>
    )


}

export const useTransactions = () => {return useContext(TransactionContext)}