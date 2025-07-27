import React, { useState, useEffect } from 'react'
import appwriteService from "../../appwrite/config";
import { Container, PostCard } from '../../components'
import { Query } from "appwrite"; 
function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
       
        appwriteService.getPosts([
            Query.equal("status", "active"), 
            Query.orderDesc("$createdAt"), 
            Query.limit(9) 
        ])
        .then((response) => {
            if (response && response.documents) {
                setPosts(response.documents);
            }
        })
        .finally(() => {
            setLoading(false); 
        });
    }, []); 
    
    if (loading) {
        return (
            <div className="w-full py-8 text-center">
                <Container>
                    <div className="flex flex-wrap justify-center">
                        <h1 className="text-2xl font-bold text-gray-600">Loading posts...</h1>
                    </div>
                </Container>
            </div>
        );
    }

    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap justify-center">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold text-gray-600">
                                No posts available. Login or create one!
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        );
    }

    return (
        <div className='w-full py-8'>
            
            <Container fluid> 
                <div className='flex flex-wrap -mx-2'> 
                    {posts.map((post) => (
                        <div
                            key={post.$id}
                           
                            className='p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'
                        >
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default Home;
