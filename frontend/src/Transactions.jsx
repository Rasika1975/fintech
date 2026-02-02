import TransactionTable from './TransactionTable';

const Transactions = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Transaction History</h2>
      <TransactionTable />
    </div>
  );
};
export default Transactions;