import React, { useState } from 'react'
import { ShipWheelIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import useSignUp from '../hooks/useSingUp';

const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const { isPending, error, signupMutation } = useSignUp();

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData);
  }

  return (
    <div className='min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-base-200 via-base-300 to-base-200' data-theme="forest">
      <div className='border border-primary/30 flex flex-col lg:flex-row w-full max-w-6xl mx-auto 
      bg-base-100 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm'>
        
        {/* Signup form left side */}
        <div className='w-full lg:w-1/2 p-6 sm:p-10 lg:p-12 flex flex-col'>
          {/* Logo */}
          <div className='mb-8 flex items-center justify-start gap-3'>
            <div className='p-2 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg'>
              <ShipWheelIcon className='w-7 h-7 text-white' />
            </div>
            <span className='text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent tracking-tight'>
              Streamify
            </span>
          </div>

          <div className='w-full flex-1 flex flex-col justify-center'>
            <form onSubmit={handleSignup} className='space-y-6'>
              {/* Header */}
              <div className='space-y-2'>
                <h2 className='text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
                  Create an Account
                </h2>
                <p className='text-sm text-base-content/70'>
                  Join Streamify and start your language learning journey adventure!
                </p>
              </div>

              {/* Form Fields */}
              <div className='space-y-4'>
                {/* Full Name */}
                <div className='form-control w-full'>
                  <label className='label'>
                    <span className='label-text font-medium'>Full Name</span>
                  </label>
                  <input
                    type='text'
                    placeholder='Your full name'
                    className='input input-bordered w-full focus:input-primary transition-all duration-300'
                    value={signupData.fullName}
                    onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                    required
                  />
                </div>

                {/* Email */}
                <div className='form-control w-full'>
                  <label className='label'>
                    <span className='label-text font-medium'>Email</span>
                  </label>
                  <input
                    type='email'
                    placeholder='your.email@example.com'
                    className='input input-bordered w-full focus:input-primary transition-all duration-300'
                    value={signupData.email}
                    onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                    required
                  />
                </div>

                {/* Password */}
                <div className='form-control w-full'>
                  <label className='label'>
                    <span className='label-text font-medium'>Password</span>
                  </label>
                  <input
                    type='password'
                    placeholder='Create a strong password'
                    className='input input-bordered w-full focus:input-primary transition-all duration-300'
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    required
                  />
                  <label className='label'>
                    <span className='label-text-alt text-base-content/60'>
                      Password must be at least 6 characters long
                    </span>
                  </label>
                </div>

                {/* Terms Checkbox */}
                <div className='form-control'>
                  <label className='label cursor-pointer justify-start gap-3 py-3'>
                    <input type='checkbox' className='checkbox checkbox-primary checkbox-sm' required />
                    <span className='text-sm leading-relaxed text-base-content/80'>
                      I agree to the {" "}
                      <span className='text-primary hover:underline cursor-pointer font-medium'>Terms of Service</span>
                      {" "} and {" "}
                      <span className='text-primary hover:underline cursor-pointer font-medium'>Privacy Policy</span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                className='btn btn-primary w-full text-base h-12 shadow-lg hover:shadow-xl transition-all duration-300' 
                type='submit'
                disabled={isPending}
              >
                {isPending ? (
                  <>
                    <span className='loading loading-spinner loading-sm'></span>
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              {/* Sign In Link */}
              <div className='text-center pt-2'>
                <p className='text-sm text-base-content/70'>
                  Already have an account?{' '}
                  <Link to='/login' className='text-primary hover:text-primary/80 font-semibold transition-colors duration-200'>
                    Sign In
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Image right side */}
        <div className='hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 items-center justify-center p-12 relative overflow-hidden'>
          {/* Decorative blur circles */}
          <div className='absolute top-10 right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl'></div>
          <div className='absolute bottom-10 left-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl'></div>
          
          <div className='max-w-md relative z-10'>
            {/* Illustration */}
            <div className='relative aspect-square max-w-sm mx-auto mb-8 group'>
              <div className='absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl transform group-hover:scale-105 transition-transform duration-500'></div>
              <img 
                src="/Video call.png" 
                alt="Language connection illustration" 
                className='w-full h-full relative z-10 drop-shadow-2xl' 
              />
            </div>

            <div className='text-center space-y-4'>
              <h2 className='text-2xl font-bold text-base-content'>
                Connect with language partners worldwide
              </h2>
              <p className='text-base-content/70 leading-relaxed'>
                Practice conversations, make friends, and improve your language skills together.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage