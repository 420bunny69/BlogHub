import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {

  // Add a check to ensure featuredImage exists before rendering the img tag
  const imageUrl = featuredImage ? appwriteService.getFile(featuredImage) : null;

  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                {/* Conditionally render the image tag */}
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={title}
                        className='rounded-xl'
                    />
                ) : (
                    // Optional: Render a placeholder div or default image here
                    // if you want something instead of nothing.
                    // For now, we'll just render nothing.
                    <div className='w-full h-48 bg-gray-300 rounded-xl flex items-center justify-center text-gray-600'>
                        No Image
                    </div>
                )}
            </div>
            <h2
            className='text-xl font-bold'
            >{title}</h2>
        </div>
    </Link>
  )
}

export default PostCard
