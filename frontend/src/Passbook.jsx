const Passbook = () => {
    const entries = [
      { date: '2026-02-01', desc: 'Deposit - UPI', debit: '-', credit: '5000.00', balance: '150320.75' },
      { date: '2026-01-30', desc: 'Transfer to Mom', debit: '250.00', credit: '-', balance: '145320.75' },
      { date: '2026-01-29', desc: 'ATM Withdrawal', debit: '1000.00', credit: '-', balance: '145570.75' },
    ];
  
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6">Digital Passbook 📖</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3 text-red-500">Debit</th>
                <th className="px-6 py-3 text-green-500">Credit</th>
                <th className="px-6 py-3">Balance</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, idx) => (
                <tr key={idx} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                  <td className="px-6 py-4">{entry.date}</td>
                  <td className="px-6 py-4">{entry.desc}</td>
                  <td className="px-6 py-4 text-red-500">{entry.debit}</td>
                  <td className="px-6 py-4 text-green-500">{entry.credit}</td>
                  <td className="px-6 py-4 font-bold">₹{entry.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  export default Passbook;