import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { CheckCircle, MapPin, UserPlus, Users, Sparkles } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getOutgoingFriendReqs, getRecommendedUsers, getUserFriends, sendFriendRequest } from '../utils/api';
import FriendCard, { getLanguageFlag } from '../components/FriendCard';
import NoFriendsFound from '../components/NoFriendsFound';

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ['friends'],
    queryFn: getUserFriends,
  })

  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ['users'],
    queryFn: getRecommendedUsers,
  })

  const { data: outgoingFriendReqs } = useQuery({
    queryKey: ['outgoingFriendReqs'],
    queryFn: getOutgoingFriendReqs,
  })

  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outgoingFriendReqs'] }),
  })

  useEffect(() => {
    const outgoingIds = new Set();
    if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
      outgoingFriendReqs.forEach((req) => {
        outgoingIds.add(req.recipient._id);
      });
      setOutgoingRequestsIds(outgoingIds);
    }
  }, [outgoingFriendReqs]);

  return (
    <div className='min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-100 p-4 sm:p-6 lg:p-8'>
      <div className='container mx-auto space-y-12'>
        
        {/* Friends Section */}
        <section className='space-y-6'>
          <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-base-200 p-6 rounded-2xl border border-base-300 shadow-lg'>
            <div>
              <h2 className='text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'>
                Your Friends
              </h2>
              <p className='text-sm opacity-70 mt-1'>
                {friends.length} {friends.length === 1 ? 'friend' : 'friends'} connected
              </p>
            </div>
            <Link to="/notifications" className="btn btn-primary btn-sm gap-2 shadow-lg hover:shadow-xl transition-all">
              <Users className='size-4' />
              Friend Requests
            </Link>
          </div>

          {loadingFriends ? (
            <div className='flex justify-center py-16'>
              <div className='flex flex-col items-center gap-4'>
                <span className='loading loading-spinner loading-lg text-primary' />
                <p className='text-sm opacity-70'>Loading your friends...</p>
              </div>
            </div>
          ) : friends.length === 0 ? (
            <NoFriendsFound />
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
              {friends.map((friend) => (
                <FriendCard key={friend._id} friend={friend} />
              ))}
            </div>
          )}
        </section>

        {/* Recommended Users Section */}
        <section className='space-y-6'>
          <div className='bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 p-8 rounded-2xl border border-primary/20 shadow-xl'>
            <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
              <div>
                <div className='flex items-center gap-3 mb-2'>
                  <Sparkles className='size-8 text-primary animate-pulse' />
                  <h2 className='text-3xl sm:text-4xl font-bold tracking-tight'>
                    Meet New Learners
                  </h2>
                </div>
                <p className='text-base opacity-80 ml-11'>
                  Discover perfect language exchange partners based on your profile
                </p>
              </div>
            </div>
          </div>

          {loadingUsers ? (
            <div className='flex justify-center py-16'>
              <div className='flex flex-col items-center gap-4'>
                <span className='loading loading-spinner loading-lg text-secondary' />
                <p className='text-sm opacity-70'>Finding perfect matches...</p>
              </div>
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className='card bg-base-200 border border-base-300 shadow-lg'>
              <div className='card-body p-12 text-center'>
                <div className='flex justify-center mb-4'>
                  <Users className='size-16 opacity-30' />
                </div>
                <h3 className='font-bold text-xl mb-2'>No recommendations available</h3>
                <p className='text-base-content opacity-70'>
                  Check back later for new language partners!
                </p>
              </div>
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {recommendedUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

                return (
                  <div 
                    key={user._id} 
                    className='card bg-base-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-base-300 group'
                  >
                    <div className='card-body p-6 space-y-4'>
                      {/* Profile Header */}
                      <div className='flex items-start gap-4'>
                        <div className='avatar'>
                          <div className='w-20 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 group-hover:ring-secondary transition-all'>
                            <img src={user.profilePic} alt={user.fullName} />
                          </div>
                        </div>

                        <div className='flex-1 min-w-0'>
                          <h3 className='font-bold text-xl mb-1 truncate'>{user.fullName}</h3>
                          {user.location && (
                            <div className='flex items-center text-sm opacity-70 gap-1'>
                              <MapPin className='size-4 flex-shrink-0' />
                              <span className='truncate'>{user.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Language Badges */}
                      <div className='space-y-2'>
                        <div className='flex items-center gap-2 bg-secondary/10 rounded-lg p-3 border border-secondary/20'>
                          {getLanguageFlag(user.nativeLanguage)}
                          <span className='text-sm font-medium'>
                            Native: <span className='text-secondary font-semibold'>{capitalize(user.nativeLanguage)}</span>
                          </span>
                        </div>
                        <div className='flex items-center gap-2 bg-primary/10 rounded-lg p-3 border border-primary/20'>
                          {getLanguageFlag(user.learningLanguages)}
                          <span className='text-sm font-medium'>
                            Learning: <span className='text-primary font-semibold'>{capitalize(user.learningLanguages)}</span>
                          </span>
                        </div>
                      </div>

                      {/* Bio */}
                      {user.bio && (
                        <div className='bg-base-300 rounded-lg p-3'>
                          <p className='text-sm leading-relaxed line-clamp-3'>{user.bio}</p>
                        </div>
                      )}

                      {/* Action Button */}
                      <button 
                        className={`btn w-full gap-2 ${
                          hasRequestBeenSent 
                            ? 'btn-success btn-disabled' 
                            : 'btn-primary shadow-lg hover:shadow-xl'
                        }`}
                        onClick={() => sendRequestMutation(user._id)}
                        disabled={hasRequestBeenSent || isPending}
                      >
                        {hasRequestBeenSent ? (
                          <>
                            <CheckCircle className='size-5' />
                            Request Sent
                          </>
                        ) : (
                          <>
                            <UserPlus className='size-5' />
                            Send Friend Request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default HomePage

const capitalize = (str) => {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};