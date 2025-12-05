import React, { useState } from 'react'
import useAuthUser from '../hooks/useAuthUser';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { completeOnboarding } from '../utils/api';
import { CameraIcon, MapPinIcon, ShipWheelIcon, ShuffleIcon, LoaderIcon } from 'lucide-react';
import { LANGUAGES } from '../constants';

const OnboardingsPage = () => {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();

  const [formState, setFormState] = useState({
    fullName: authUser?.fullName || '',
    bio: authUser?.bio || '',
    nativeLanguage: authUser?.nativeLanguage || '',
    learningLanguages: authUser?.learningLanguages || authUser?.learningLanguage || '',
    location: authUser?.location || '',
    profilePic: authUser?.profilePic || '',
  });

  const { mutate: onboardingsMutation, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: () => {
      toast.success('Profile onboarded successfully!');
      queryClient.invalidateQueries({ queryKey: ['authUser'] });
    },
    onError: (error) => {
      toast.error(`Onboarding failed: ${error.message}`);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingsMutation(formState);
  }

  const handleRandomAvatar = () => {
    const idx = Math.floor(Math.random() * 70) + 1; // pravatar supports 1-70
    const avatarUrl = `https://i.pravatar.cc/150?img=${idx}`;
    setFormState({ ...formState, profilePic: avatarUrl });
    toast.success('Random avatar generated!');
  }

  return (
    <div className='min-h-screen bg-base-100 flex items-center justify-center p-4'>
      <div className='card bg-base-200 w-full max-w-3xl shadow-xl'>
        <div className='card-body p-6 sm:p-8'>
          <h1 className='text-2xl sm:text-3xl font-bold text-center mb-6'>Complete Your Profile</h1>

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div className='flex flex-col items-center justify-center space-y-4'>
              <div className='w-32 h-32 rounded-full bg-base-300 overflow-hidden'>
                {formState.profilePic ? (
                  <img src={formState.profilePic}
                    alt='Profile Preview'
                    className='object-cover w-full h-full'
                  />
                ) : (
                  <div className='flex items-center justify-center h-full'>
                    <CameraIcon className='w-12 h-12 text-base-content opacity-40' />
                  </div>
                )}
              </div>


              {/* Generate Random Avatar BTN */}
              <div className='flex items-center gap-2'>
                <button type='button' onClick={handleRandomAvatar} className='btn btn-accent'>
                  <ShuffleIcon className='w-4 h-4 mr-2' />
                  Generate Random Avatar
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text'>Full Name</span>
              </label>
              <input
                type='text'
                placeholder='Your full name'
                className='input input-bordered w-full'
                value={formState.fullName}
                onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                required
              />
            </div>

            {/* Bio */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text'>Bio</span>
              </label>
              <textarea
                placeholder='A short bio about yourself'
                className='textarea textarea-bordered h-24 w-full'
                value={formState.bio}
                onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                required
              />
            </div>

            {/*  Language */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {/* Native Language */}
              <div className='form-control'>
                <label className='label'>
                  <span className='label-text'>Native Language</span>
                </label>
                <select
                  name='nativeLanguage'
                  value={formState.nativeLanguage}
                  onChange={(e) => setFormState({ ...formState, nativeLanguage: e.target.value })}
                  className='select select-bordered w-full'>
                  <option value=''>Select your native language</option>
                  {LANGUAGES.map((lang, i) => (
                    <option key={`native-${lang}-${i}`} value={lang.toLocaleLowerCase()}>{lang}</option>
                  ))}
                </select>
              </div>

              {/* Learning Language */}
              <div className='form-control'>
                <label className='label'>
                  <span className='label-text'>Learning Language</span>
                </label>
                <select
                  name="learningLanguages"
                  value={formState.learningLanguages}
                  onChange={(e) => setFormState({ ...formState, learningLanguages: e.target.value })}
                  className='select select-bordered w-full'>
                  <option value="">Select language you're learing</option>
                  {LANGUAGES.map((lang, i) => (
                    <option key={`learning-${lang}-${i}`} value={lang.toLocaleLowerCase()}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Location */}
            <div className='form-control'>
              <label className="label">
                <span className="label-text">Location</span>
              </label>
              <div className='relative'>
                <MapPinIcon className='absolute top-1/2 transform -translate-y-1/2 left-3 w-5 h-5 text-base-content opacity-70' />
                <input
                  type="text"
                  name='location'
                  value={formState.location}
                  onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                  className='input input-bordered w-full pl-10'
                  placeholder='City, Country' />
              </div>
            </div>

            {/* Submit Button */}
            <button className='btn btn-primary w-full '
              disabled={isPending}
              type='submit'>
              {!isPending ? (
                <>
                  <ShipWheelIcon className='w-5 h-5 mr-2' />
                  Complete Onboarding
                </>
              ) : (
                <>
                  <LoaderIcon className='animate-spin w-5 h-5 mr-2' />
                  Onboarding...
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default OnboardingsPage