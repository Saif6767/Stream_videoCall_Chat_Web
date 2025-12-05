import React from 'react'
import { LANGUAGE_TO_FLAG } from '../constants/index'
import { Link } from 'react-router-dom'

const FriendCard = ({ friend }) => {
    return (
        <div className='card bg-base-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-base-300'>
            <div className='card-body p-5'>
                {/* Profile Section */}
                <div className='flex items-center gap-4 mb-4'>
                    <div className='avatar'>
                        <div className='w-14 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2'>
                            <img src={friend.profilePic} alt={friend.fullName} />
                        </div>
                    </div>
                    <div className='flex-1 min-w-0'>
                        <h3 className='font-bold text-lg truncate'>
                            {friend.fullName}
                        </h3>
                    </div>
                </div>

                {/* Language Badges */}
                <div className='space-y-2 mb-4'>
                    <div className='flex items-center gap-2 bg-base-300 rounded-lg p-2.5'>
                        {getLanguageFlag(friend.nativeLanguage)}
                        <span className='text-sm font-medium'>
                            Native: <span className='text-primary'>{friend.nativeLanguage}</span>
                        </span>
                    </div>
                    <div className='flex items-center gap-2 bg-base-300 rounded-lg p-2.5'>
                        {getLanguageFlag(friend.learningLanguages)}
                        <span className='text-sm font-medium'>
                            Learning: <span className='text-secondary'>{friend.learningLanguages}</span>
                        </span>
                    </div>
                </div>

                {/* Message Button */}
                <Link 
                    to={`/chat/${friend._id}`} 
                    className='btn btn-primary w-full gap-2'
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    Message
                </Link>
            </div>
        </div>
    )
}

export default FriendCard

export function getLanguageFlag(language) {
    if (!language) return null;

    const langLower = language.toLowerCase();
    const countryCode = LANGUAGE_TO_FLAG[langLower];

    if (countryCode) {
        return (
            <img 
                src={`https://flagcdn.com/24x18/${countryCode}.png`} 
                alt={`${language} flag`} 
                className='h-4 w-6 rounded shadow-sm object-cover'
            />
        ); 
    }
    return null;
}