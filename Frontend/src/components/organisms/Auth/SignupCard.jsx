import { LucideLoader2, TriangleAlert } from 'lucide-react';
import { FaCheck } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export const SignupCard = ({ 
    signupForm, 
    setSignupForm, 
    validationError, 
    onSignupFormSubmit,
    error,
    isPending,
    isSuccess
}) => {

    const navigate = useNavigate();

    return (
        <Card className="w-full bg-slate-900 border-slate-800 shadow-2xl backdrop-blur-sm">
            <CardHeader className="space-y-1">
                <CardTitle className="text-xl font-bold text-white text-center">Sign Up</CardTitle>
                <CardDescription className="text-slate-400 text-center text-xs">
                    Sign up to access your WhisperNet account
                </CardDescription>

                {validationError && (
                    <div className='bg-destructive/10 border border-destructive/20 p-3 rounded-xl flex items-center gap-x-2 text-xs text-destructive mt-3'>
                        <TriangleAlert className='size-4 shrink-0' />
                        <p>{validationError.message}</p>
                    </div>
                )}

                {error && (
                    <div className='bg-destructive/10 border border-destructive/20 p-3 rounded-xl flex items-center gap-x-2 text-xs text-destructive mt-3'>
                        <TriangleAlert className='size-4 shrink-0' />
                        <p>{error.message}</p>
                    </div>
                )}

                {isSuccess && (
                    <div className='bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center gap-x-2 text-xs text-emerald-450 mt-3'>  
                        <FaCheck className='size-4 shrink-0 text-emerald-450' />
                        <p className="flex items-center gap-1 text-emerald-450">
                            Successfully signed up. Redirecting...
                            <LucideLoader2 className="animate-spin size-3.5 ml-1" />
                        </p>
                    </div>
                )}
            </CardHeader>
            <CardContent className="pt-2">
                <form className='space-y-4' onSubmit={onSignupFormSubmit}>
                    <Input
                        className="bg-slate-950 border-slate-800 focus-visible:ring-slack focus-visible:ring-offset-0 text-slate-100 placeholder:text-slate-500 h-11 px-4 rounded-xl"
                        placeholder="Email Address"
                        required
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        value={signupForm.email}
                        type="email"
                        disabled={isPending}
                    />
                    <Input
                        className="bg-slate-950 border-slate-800 focus-visible:ring-slack focus-visible:ring-offset-0 text-slate-100 placeholder:text-slate-500 h-11 px-4 rounded-xl"
                        placeholder="Your username"
                        required
                        onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                        value={signupForm.username}
                        type="text"
                        disabled={isPending}
                    />
                    <Input
                        className="bg-slate-950 border-slate-800 focus-visible:ring-slack focus-visible:ring-offset-0 text-slate-100 placeholder:text-slate-500 h-11 px-4 rounded-xl"
                        placeholder="Password"
                        required
                        onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                        value={signupForm.password}
                        type="password"
                        disabled={isPending}
                    />
                    <Input
                        className="bg-slate-950 border-slate-800 focus-visible:ring-slack focus-visible:ring-offset-0 text-slate-100 placeholder:text-slate-500 h-11 px-4 rounded-xl"
                        placeholder="Confirm Password"
                        required
                        onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                        value={signupForm.confirmPassword}
                        type="password"
                        disabled={isPending}
                    />
                    <Button 
                        disabled={isPending}
                        size="lg"
                        type="submit"
                        className="w-full bg-gradient-to-r from-slack to-slack-medium text-white hover:opacity-90 active:scale-[0.99] transition-all font-semibold h-11 rounded-xl shadow-md mt-2 flex items-center justify-center gap-2"
                    >
                        {isPending ? (
                            <>
                                <LucideLoader2 className="animate-spin size-4" />
                                Signing Up...
                            </>
                        ) : 'Continue'}
                    </Button>
                </form>

                <Separator className="my-5 bg-slate-800" />

                <p className='text-xs text-slate-400 text-center mt-2'>
                    Already have an account?{' '}
                    <span 
                        className='text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer font-semibold transition-colors'
                        onClick={() => navigate('/auth/signin')}
                    >
                        Sign In
                    </span>
                </p>
            </CardContent>
        </Card>
    );
};