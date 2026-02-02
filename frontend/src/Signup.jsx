import { Link } from 'react-router-dom';

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary">🏦 SMART FINBANK</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Create your premium account.</p>
        </div>
        <form className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label><input type="text" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" /></div>
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label><input type="email" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" /></div>
          <div><label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label><input type="password" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md" /></div>
          <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark">Sign Up</button>
        </form>
        <p className="text-center text-sm text-gray-500"><Link to="/login" className="text-primary hover:underline">Already have an account? Sign in</Link></p>
      </div>
    </div>
  );
};
export default Signup;