'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Eye, EyeOff, Users, Zap, Shield, CheckCircle, ArrowLeft } from 'lucide-react'

// Validation schemas
const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional()
})

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine((val) => val === true, 'You must agree to the terms and conditions')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
})

const forgotEmailSchema = z.object({
  email: z.string().email('Please enter a valid email address')
})

const resetCodeSchema = z.object({
  code: z.string().length(5, 'Please enter the 5-digit code')
})

const resetPasswordSchema = z.object({
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
})

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [forgotPasswordStep, setForgotPasswordStep] = useState(null) // null, 'email', 'code', 'password'
  const [resetEmail, setResetEmail] = useState('')

  // Login form
  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  })

  // Signup form
  const signupForm = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false
    }
  })

  // Forgot password forms
  const forgotEmailForm = useForm({
    resolver: zodResolver(forgotEmailSchema),
    defaultValues: {
      email: ''
    }
  })

  const resetCodeForm = useForm({
    resolver: zodResolver(resetCodeSchema),
    defaultValues: {
      code: ''
    }
  })

  const resetPasswordForm = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: ''
    }
  })

  const onLogin = async (data) => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock authentication - store in localStorage
      const user = {
        email: data.email,
        name: data.email.split('@')[0],
        loginTime: new Date().toISOString()
      }
      
      localStorage.setItem('collabspace_user', JSON.stringify(user))
      if (data.rememberMe) {
        localStorage.setItem('collabspace_remember', 'true')
      }
      
      setMessage('Login successful! Welcome back to CollabSpace.')
    } catch (error) {
      setMessage('Login failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const onSignup = async (data) => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock user creation - store in localStorage
      const user = {
        email: data.email,
        name: data.name,
        signupTime: new Date().toISOString()
      }
      
      localStorage.setItem('collabspace_user', JSON.stringify(user))
      setMessage('Account created successfully! Welcome to CollabSpace.')
      
      // Switch to login tab after successful signup
      setTimeout(() => {
        setActiveTab('login')
        setMessage('Account created! Please log in with your credentials.')
      }, 2000)
    } catch (error) {
      setMessage('Signup failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = () => {
    setForgotPasswordStep('email')
    setMessage('')
  }

  const onForgotEmail = async (data) => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setResetEmail(data.email)
      setMessage('Verification code sent to your email address.')
      setForgotPasswordStep('code')
    } catch (error) {
      setMessage('Failed to send verification code. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const onResetCode = async (data) => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Simulate API call and code verification
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock code validation (accept any 5-digit code)
      if (data.code.length === 5) {
        setMessage('Code verified successfully.')
        setForgotPasswordStep('password')
      } else {
        setMessage('Invalid verification code. Please try again.')
      }
    } catch (error) {
      setMessage('Failed to verify code. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const onResetPassword = async (data) => {
    setIsLoading(true)
    setMessage('')
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setMessage('Password reset successfully! Please log in with your new password.')
      
      // Reset forms and go back to login
      setTimeout(() => {
        setForgotPasswordStep(null)
        setResetEmail('')
        forgotEmailForm.reset()
        resetCodeForm.reset()
        resetPasswordForm.reset()
        setMessage('Password reset complete. Please log in.')
      }, 2000)
    } catch (error) {
      setMessage('Failed to reset password. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const goBackToLogin = () => {
    setForgotPasswordStep(null)
    setResetEmail('')
    setMessage('')
    forgotEmailForm.reset()
    resetCodeForm.reset()
    resetPasswordForm.reset()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:block space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                CollabSpace
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-md">
              The ultimate platform for seamless collaboration, bringing teams together to create amazing things.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Lightning Fast</h3>
                <p className="text-sm text-muted-foreground">Real-time collaboration with instant sync across all devices</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="h-4 w-4 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">Enterprise-grade security with end-to-end encryption</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Always Reliable</h3>
                <p className="text-sm text-muted-foreground">99.9% uptime with automatic backups and version control</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Forms */}
        <div className="w-full max-w-md mx-auto lg:mx-0">
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="space-y-2 text-center pb-6">
              <div className="flex lg:hidden items-center justify-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  CollabSpace
                </h1>
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                Welcome {activeTab === 'login' ? 'Back' : 'to CollabSpace'}
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {activeTab === 'login' 
                  ? 'Sign in to your account to continue collaborating' 
                  : 'Create your account and start collaborating today'
                }
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                  <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    Log In
                  </TabsTrigger>
                  <TabsTrigger value="signup" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    Sign Up
                  </TabsTrigger>
                </TabsList>

                {/* Login Tab - with Forgot Password Flow */}
                <TabsContent value="login" className="space-y-4">
                  {!forgotPasswordStep && (
                    <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="Enter your email"
                          {...loginForm.register('email')}
                          className="h-11"
                        />
                        {loginForm.formState.errors.email && (
                          <p className="text-sm text-destructive">{loginForm.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <div className="relative">
                          <Input
                            id="login-password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter your password"
                            {...loginForm.register('password')}
                            className="h-11 pr-10"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                        {loginForm.formState.errors.password && (
                          <p className="text-sm text-destructive">{loginForm.formState.errors.password.message}</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="remember"
                            checked={loginForm.watch('rememberMe')}
                            onCheckedChange={(checked) => loginForm.setValue('rememberMe', checked)}
                          />
                          <Label htmlFor="remember" className="text-sm text-muted-foreground">
                            Remember me
                          </Label>
                        </div>
                        <Button
                          type="button"
                          variant="link"
                          className="p-0 h-auto text-sm text-primary hover:text-primary/80"
                          onClick={handleForgotPassword}
                        >
                          Forgot password?
                        </Button>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                      </Button>
                    </form>
                  )}

                  {/* Forgot Password - Email Step */}
                  {forgotPasswordStep === 'email' && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto"
                          onClick={goBackToLogin}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h3 className="text-lg font-semibold">Reset Password</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        Enter your email address and we'll send you a verification code.
                      </p>
                      <form onSubmit={forgotEmailForm.handleSubmit(onForgotEmail)} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="forgot-email">Email Address</Label>
                          <Input
                            id="forgot-email"
                            type="email"
                            placeholder="Enter your email"
                            {...forgotEmailForm.register('email')}
                            className="h-11"
                          />
                          {forgotEmailForm.formState.errors.email && (
                            <p className="text-sm text-destructive">{forgotEmailForm.formState.errors.email.message}</p>
                          )}
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          disabled={isLoading}
                        >
                          {isLoading ? 'Sending Code...' : 'Continue'}
                        </Button>
                      </form>
                    </div>
                  )}

                  {/* Forgot Password - Code Step */}
                  {forgotPasswordStep === 'code' && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto"
                          onClick={() => setForgotPasswordStep('email')}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h3 className="text-lg font-semibold">Enter Verification Code</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        We've sent a 5-digit verification code to <strong>{resetEmail}</strong>
                      </p>
                      <form onSubmit={resetCodeForm.handleSubmit(onResetCode)} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="reset-code">Verification Code</Label>
                          <Input
                            id="reset-code"
                            type="text"
                            placeholder="Enter 5-digit code"
                            maxLength={5}
                            {...resetCodeForm.register('code')}
                            className="h-11 text-center text-lg tracking-widest"
                          />
                          {resetCodeForm.formState.errors.code && (
                            <p className="text-sm text-destructive">{resetCodeForm.formState.errors.code.message}</p>
                          )}
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          disabled={isLoading}
                        >
                          {isLoading ? 'Verifying...' : 'Verify Code'}
                        </Button>
                      </form>
                    </div>
                  )}

                  {/* Forgot Password - New Password Step */}
                  {forgotPasswordStep === 'password' && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="p-0 h-auto"
                          onClick={() => setForgotPasswordStep('code')}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </Button>
                        <h3 className="text-lg font-semibold">Create New Password</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        Please enter your new password below.
                      </p>
                      <form onSubmit={resetPasswordForm.handleSubmit(onResetPassword)} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="new-password">New Password</Label>
                          <div className="relative">
                            <Input
                              id="new-password"
                              type={showPassword ? 'text' : 'password'}
                              placeholder="Create new password"
                              {...resetPasswordForm.register('password')}
                              className="h-11 pr-10"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                          {resetPasswordForm.formState.errors.password && (
                            <p className="text-sm text-destructive">{resetPasswordForm.formState.errors.password.message}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="confirm-new-password">Confirm New Password</Label>
                          <div className="relative">
                            <Input
                              id="confirm-new-password"
                              type={showConfirmPassword ? 'text' : 'password'}
                              placeholder="Confirm new password"
                              {...resetPasswordForm.register('confirmPassword')}
                              className="h-11 pr-10"
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                          {resetPasswordForm.formState.errors.confirmPassword && (
                            <p className="text-sm text-destructive">{resetPasswordForm.formState.errors.confirmPassword.message}</p>
                          )}
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          disabled={isLoading}
                        >
                          {isLoading ? 'Updating Password...' : 'Update Password'}
                        </Button>
                      </form>
                    </div>
                  )}
                </TabsContent>

                {/* Signup Tab */}
                <TabsContent value="signup" className="space-y-4">
                  <form onSubmit={signupForm.handleSubmit(onSignup)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-name">Full Name</Label>
                      <Input
                        id="signup-name"
                        type="text"
                        placeholder="Enter your full name"
                        {...signupForm.register('name')}
                        className="h-11"
                      />
                      {signupForm.formState.errors.name && (
                        <p className="text-sm text-destructive">{signupForm.formState.errors.name.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input
                        id="signup-email"
                        type="email"
                        placeholder="Enter your email"
                        {...signupForm.register('email')}
                        className="h-11"
                      />
                      {signupForm.formState.errors.email && (
                        <p className="text-sm text-destructive">{signupForm.formState.errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Input
                          id="signup-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Create a password"
                          {...signupForm.register('password')}
                          className="h-11 pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {signupForm.formState.errors.password && (
                        <p className="text-sm text-destructive">{signupForm.formState.errors.password.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signup-confirm-password">Confirm Password</Label>
                      <div className="relative">
                        <Input
                          id="signup-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="Confirm your password"
                          {...signupForm.register('confirmPassword')}
                          className="h-11 pr-10"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                      {signupForm.formState.errors.confirmPassword && (
                        <p className="text-sm text-destructive">{signupForm.formState.errors.confirmPassword.message}</p>
                      )}
                    </div>

                    <div className="flex items-start space-x-2">
                      <Checkbox 
                        id="terms"
                        checked={signupForm.watch('agreeToTerms')}
                        onCheckedChange={(checked) => signupForm.setValue('agreeToTerms', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
                        I agree to the{' '}
                        <Button variant="link" className="p-0 h-auto text-sm text-primary hover:text-primary/80">
                          Terms of Service
                        </Button>
                        {' '}and{' '}
                        <Button variant="link" className="p-0 h-auto text-sm text-primary hover:text-primary/80">
                          Privacy Policy
                        </Button>
                      </Label>
                    </div>
                    {signupForm.formState.errors.agreeToTerms && (
                      <p className="text-sm text-destructive">{signupForm.formState.errors.agreeToTerms.message}</p>
                    )}

                    <Button 
                      type="submit" 
                      className="w-full h-11 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              {/* Success/Error Message */}
              {message && (
                <Alert className="mt-4 border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    {message}
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-muted-foreground">
            <p>
              {activeTab === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
              <Button 
                variant="link" 
                className="p-0 h-auto text-sm text-primary hover:text-primary/80"
                onClick={() => setActiveTab(activeTab === 'login' ? 'signup' : 'login')}
              >
                {activeTab === 'login' ? 'Sign up here' : 'Log in here'}
              </Button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}