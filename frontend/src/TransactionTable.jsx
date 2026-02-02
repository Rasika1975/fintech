const transactions = [
    { id: 'TXN12345', type: 'Deposit', amount: 5000, status: 'Completed', date: '2026-02-01' },
    { id: 'TXN12346', type: 'Transfer', amount: -250, status: 'Completed', date: '2026-01-30' },
    { id: 'TXN12347', type: 'Withdrawal', amount: -1000, status: 'Completed', date: '2026-01-29' },
    { id: 'TXN12348', type: 'Bill Payment', amount: -75.50, status: 'Pending', date: '2026-02-02' },
    { id: 'TXN12349', type: 'Deposit', amount: 2000, status: 'Completed', date: '2026-01-28' },
];

const StatusBadge = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses = {
        Completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        Pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        Failed: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return <span className={`${baseClasses} ${statusClasses[status] || 'bg-gray-100 text-gray-800'}`}>{status}</span>;
};

const TransactionTable = ({ limit }) => {
    const displayTransactions = limit ? transactions.slice(0, limit) : transactions;

    return (
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Transaction ID</th>
                            <th scope="col" className="px-6 py-3">Type</th>
                            <th scope="col" className="px-6 py-3">Amount</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayTransactions.map((tx) => (
                            <tr key={tx.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {tx.id}
                                </th>
                                <td className="px-6 py-4">{tx.type}</td>
                                <td className={`px-6 py-4 font-medium ${tx.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    ₹{Math.abs(tx.amount).toFixed(2)}
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={tx.status} />
                                </td>
                                <td className="px-6 py-4">{tx.date}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TransactionTable;