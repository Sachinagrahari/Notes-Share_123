
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LogIn, KeyRound, Phone, AlertCircle } from 'lucide-react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}

function LoginPageContent() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { currentUser, loading: authLoading } = useAuth();
  const [isApiKeyMissing, setIsApiKeyMissing] = useState(false);

  useEffect(() => {
    // Check for Firebase API Key client-side
    if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
      setIsApiKeyMissing(true);
      toast({
        title: "Configuration Incomplete",
        description: "Firebase API Key is missing. Please check your .env file.",
        variant: "destructive",
        duration: Infinity, // Keep it visible
      });
    }
  }, [toast]);

  useEffect(() => {
    if (!authLoading && currentUser) {
      router.push('/'); // Redirect if already logged in
    }
  }, [currentUser, authLoading, router]);

  useEffect(() => {
    if (isApiKeyMissing) return; // Don't initialize reCAPTCHA if API key is missing

    if (auth && !window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          console.log("reCAPTCHA solved");
        },
        'expired-callback': () => {
          toast({ title: "reCAPTCHA Expired", description: "Please try sending the OTP again.", variant: "destructive" });
        }
      });
      window.recaptchaVerifier.render().catch(err => {
        console.error("RecaptchaVerifier render error:", err);
        toast({ title: "reCAPTCHA Error", description: "Could not initialize reCAPTCHA. Please refresh.", variant: "destructive" });
      });
    }
  }, [toast, isApiKeyMissing]);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isApiKeyMissing) {
        toast({ title: "Configuration Error", description: "Firebase API Key is missing. Cannot send OTP.", variant: "destructive" });
        return;
    }
    if (!phoneNumber || !auth || !window.recaptchaVerifier) {
      toast({ title: "Error", description: "Phone number is required or reCAPTCHA not ready.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const formattedPhoneNumber = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
      
      const confirmationResult = await signInWithPhoneNumber(auth, formattedPhoneNumber, window.recaptchaVerifier);
      window.confirmationResult = confirmationResult;
      setIsOtpSent(true);
      toast({ title: "OTP Sent", description: `An OTP has been sent to ${formattedPhoneNumber}.` });
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      toast({ title: "OTP Send Error", description: error.message || "Failed to send OTP. Check console for details.", variant: "destructive" });
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
         window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible',
            'callback': (response: any) => {},
            'expired-callback': () => {}
          });
          window.recaptchaVerifier.render().catch(err => console.error("RecaptchaVerifier re-render error:", err));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
     if (isApiKeyMissing) {
        toast({ title: "Configuration Error", description: "Firebase API Key is missing. Cannot verify OTP.", variant: "destructive" });
        return;
    }
    if (!otp || !window.confirmationResult) {
      toast({ title: "Error", description: "OTP is required.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      await window.confirmationResult.confirm(otp);
      toast({ title: "Login Successful!", description: "You are now logged in." });
      router.push('/');
    } catch (error: any) {
      console.error("Error verifying OTP:", error);
      toast({ title: "OTP Verification Error", description: error.message || "Failed to verify OTP. Check console for details.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };
  
  if (authLoading || (!authLoading && currentUser && !isApiKeyMissing)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] py-12 px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl flex items-center justify-center">
            <LogIn className="mr-2 h-6 w-6 text-primary" /> Login with Mobile
          </CardTitle>
          {!isApiKeyMissing && (
            <CardDescription>
              {isOtpSent ? "Enter the OTP sent to your mobile." : "Enter your mobile number to receive an OTP."}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {isApiKeyMissing && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Firebase Configuration Error</AlertTitle>
              <AlertDescription>
                The Firebase API Key (NEXT_PUBLIC_FIREBASE_API_KEY) is missing or invalid.
                Please ensure it's correctly set in your <code>.env</code> file.
                Phone login is disabled until this is resolved.
              </AlertDescription>
            </Alert>
          )}
          {!isOtpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label htmlFor="phone" className="sr-only">Phone Number</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter mobile number (e.g., +919876543210)"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                        className="pl-10"
                        disabled={isLoading || isApiKeyMissing}
                    />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isLoading || !phoneNumber || isApiKeyMissing}>
                {isLoading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label htmlFor="otp" className="sr-only">OTP</label>
                 <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                        minLength={6}
                        maxLength={6}
                        className="pl-10"
                        disabled={isLoading || isApiKeyMissing}
                    />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isLoading || !otp || otp.length < 6 || isApiKeyMissing}>
                {isLoading ? 'Verifying OTP...' : 'Verify OTP & Login'}
              </Button>
              <Button variant="link" onClick={() => { setIsOtpSent(false); setOtp(''); }} className="w-full" disabled={isLoading || isApiKeyMissing}>
                Change mobile number
              </Button>
            </form>
          )}
          <div id="recaptcha-container"></div>
        </CardContent>
        {!isApiKeyMissing && (
            <CardFooter>
                <p className="text-xs text-muted-foreground text-center w-full">
                    Make sure to include your country code (e.g., +91 for India).
                </p>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthProvider>
      <LoginPageContent />
    </AuthProvider>
  );
}
