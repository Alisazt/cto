'use client';

import { useAuth } from '@/components/AuthProvider';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/session', {
        method: 'DELETE',
      });
      
      await signOut();
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
              </div>
              <div className="flex items-center">
                <button
                  onClick={handleSignOut}
                  className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to your Dashboard
              </h2>
              
              {user && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    {user.photoURL && (
                      <Image
                        src={user.photoURL}
                        alt="Profile"
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded-full"
                      />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        Signed in as
                      </p>
                      <p className="text-lg font-semibold text-gray-900">
                        {user.displayName || 'User'}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">
                      User Information
                    </h3>
                    <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          User ID
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 font-mono">
                          {user.uid}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Email Verified
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {user.emailVerified ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              Not Verified
                            </span>
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Provider
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {user.providerData[0]?.providerId || 'Unknown'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          Last Sign In
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900">
                          {user.metadata.lastSignInTime
                            ? new Date(user.metadata.lastSignInTime).toLocaleString()
                            : 'N/A'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-medium text-blue-900 mb-2">
                🎉 Authentication Successful!
              </h3>
              <p className="text-sm text-blue-700">
                You are now viewing a protected route. This page is only accessible to authenticated users.
                The middleware and ProtectedRoute component are working together to secure this content.
              </p>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
