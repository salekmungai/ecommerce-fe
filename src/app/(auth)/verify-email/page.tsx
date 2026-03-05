'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { CheckCircle, XCircle, Mail, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

type VerificationStatus = 'verifying' | 'success' | 'error' | 'no-token';

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, updateUser } = useAuth();
  const [status, setStatus] = useState<VerificationStatus>('verifying');
  const [errorMessage, setErrorMessage] = useState('');
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');

    if (!token) {
      setStatus('no-token');
      return;
    }

    verifyEmail(token);
  }, [searchParams]);

  const verifyEmail = async (token: string) => {
    try {
      setStatus('verifying');
      const response = await authApi.verifyEmail(token);

      if (response.success) {
        setStatus('success');
        
        // Update user's email verified status
        if (user) {
          updateUser({ ...user, emailVerified: true });
        }

        toast.success('Email verified successfully!');

        // Redirect to home after 3 seconds
        setTimeout(() => {
          router.push('/');
        }, 3000);
      } else {
        setStatus('error');
        setErrorMessage(response.message || 'Verification failed');
      }
    } catch (error: any) {
      setStatus('error');
      const message = error.response?.data?.message || 'Email verification failed';
      setErrorMessage(message);
      toast.error(message);
    }
  };

  const handleResendVerification = async () => {
    if (!user?.email) {
      toast.error('No email address found. Please login again.');
      return;
    }

    setResendLoading(true);
    try {
      const response = await authApi.resendVerification(user.email);
      
      if (response.success) {
        toast.success('Verification email sent! Check your inbox.');
      } else {
        toast.error(response.message || 'Failed to resend verification email');
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to resend email';
      toast.error(message);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card>
          <CardHeader className="text-center">
            <CardTitle>Email Verification</CardTitle>
            <CardDescription>
              Verify your email address to continue
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* Verifying State */}
            {status === 'verifying' && (
              <div className="text-center py-8">
                <Loader2 className="h-16 w-16 text-blue-600 mx-auto mb-4 animate-spin" />
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Verifying your email...
                </p>
                <p className="text-sm text-gray-600">
                  Please wait while we verify your email address.
                </p>
              </div>
            )}

            {/* Success State */}
            {status === 'success' && (
              <div className="text-center py-8">
                <div className="mb-4">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                </div>
                <Alert
                  type="success"
                  title="Email Verified!"
                  message="Your email has been verified successfully. Redirecting to home..."
                />
                <div className="mt-6">
                  <Link href="/">
                    <Button className="w-full">
                      Go to Homepage
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Error State */}
            {status === 'error' && (
              <div className="text-center py-8">
                <div className="mb-4">
                  <XCircle className="h-16 w-16 text-red-500 mx-auto" />
                </div>
                <Alert
                  type="error"
                  title="Verification Failed"
                  message={errorMessage}
                />
                
                <div className="mt-6 space-y-3">
                  {user && (
                    <Button
                      onClick={handleResendVerification}
                      loading={resendLoading}
                      className="w-full"
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Resend Verification Email
                    </Button>
                  )}
                  
                  <Link href="/">
                    <Button variant="outline" className="w-full">
                      Return to Homepage
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* No Token State */}
            {status === 'no-token' && (
              <div className="text-center py-8">
                <div className="mb-4">
                  <Mail className="h-16 w-16 text-gray-400 mx-auto" />
                </div>
                <Alert
                  type="warning"
                  title="No Verification Token"
                  message="No verification token found in the URL. Please check your email for the verification link."
                />

                <div className="mt-6 space-y-3">
                  {user?.email && !user.emailVerified && (
                    <>
                      <p className="text-sm text-gray-600 mb-4">
                        Didn&apos;t receive the email?
                      </p>
                      <Button
                        onClick={handleResendVerification}
                        loading={resendLoading}
                        className="w-full"
                      >
                        <Mail className="mr-2 h-4 w-4" />
                        Resend Verification Email
                      </Button>
                    </>
                  )}
                  
                  <Link href="/">
                    <Button variant="outline" className="w-full">
                      Return to Homepage
                    </Button>
                  </Link>
                </div>
              </div>
            )}

            {/* Additional Help */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Need help?{' '}
                <Link
                  href="/contact"
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Contact Support
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}