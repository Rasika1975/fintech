// Mock API service file
// In a real app, you would use fetch or axios to make real API calls.

export const login = async (username, password) => {
    console.log("Logging in with", username, password);
    // Simulate API call
    return new Promise(resolve => setTimeout(() => resolve({ success: true, user: { name: "John Doe" } }), 1000));
};

export const fetchDashboardData = async () => {
    return new Promise(resolve => setTimeout(() => resolve({
        balance: 150320.75,
        totalDeposits: 250000,
        totalWithdrawals: 99679.25,
        totalTransactions: 128,
    }), 500));
};

// Add other mock API functions for deposit, withdraw, transfer, etc. as needed.