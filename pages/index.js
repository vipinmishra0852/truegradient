import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import Button from '../components/Button';
import Link from 'next/link';
import ChatLayout from '../components/ChatLayout';

export default function Home() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  if (isAuthenticated) {
    return <ChatLayout />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome to TrueGradient</h1>
        <p className="text-gray-600 mb-6">Please sign in to continue.</p>
        <div className="space-y-4">
          <Link href="/auth/signin">
            <Button>Sign In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button>Sign Up</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
