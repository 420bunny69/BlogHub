// src/components/PostCard.jsx
import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
  const imageUrl = featuredImage ? appwriteService.getFile(featuredImage) : null;

  return (
    <Link to={`/post/${$id}`}>
        {/* Changed background to white, added subtle shadow, scale on hover */}
        <div className='w-full bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 transform hover:scale-102'>
            <div className='w-full h-48 mb-4 overflow-hidden'> {/* Added overflow-hidden for rounded image */}
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        // These classes were already there, ensuring consistent image display
                        className='w-full h-full object-cover rounded-t-lg' // rounded-t-lg for top corners
                    />
                ) : (
                    <div className='w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium rounded-t-lg'>
                        No Image
                    </div>
                )}
            </div>
            <div className="p-4"> {/* Added padding for text content */}
                <h2 className='text-xl font-semibold text-gray-800 mb-2'> {/* Darker, slightly bolder title */}
                    {title}
                </h2>
            </div>
        </div>
    </Link>
  )
}

export default PostCard
