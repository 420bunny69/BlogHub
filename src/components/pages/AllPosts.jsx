import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Container, PostCard } from '../../components';
import appwriteService from "../../appwrite/config";
import { Query } from "appwrite";
import { useSelector } from "react-redux";

function AllPosts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(1);
    const postsPerPage = 9;

    const loader = useRef(null);
    const userData = useSelector(state => state.auth.userData);

    const fetchPosts = useCallback(async (pageNum) => {
        if (!userData) {
            setLoading(false);
            setPosts([]);
            setHasMore(false);
            return;
        }

        setLoading(true);
        try {
            const queries = [
                Query.equal("status", "active"),
                Query.equal("userID", userData.$id),
                Query.orderDesc("$createdAt"),
                Query.limit(postsPerPage),
                Query.offset((pageNum - 1) * postsPerPage)
            ];
            const response = await appwriteService.getPosts(queries);

            if (response && response.documents) {
                if (pageNum === 1) {
                    setPosts(response.documents);
                } else {
                    setPosts(prevPosts => [...prevPosts, ...response.documents]);
                }

                if (response.documents.length < postsPerPage) {
                    setHasMore(false);
                } else {
                    setHasMore(true);
                }
            } else {
                setHasMore(false);
            }
        } catch (error) {
            console.error("Error fetching posts:", error);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    }, [userData]);

    useEffect(() => {
        fetchPosts(1);
    }, [fetchPosts]);

    useEffect(() => {
        const options = {
            root: null,
            rootMargin: "20px",
            threshold: 1.0
        };

        const observer = new IntersectionObserver((entries) => {
            const target = entries[0];
            if (target.isIntersecting && hasMore && !loading) {
                setPage(prevPage => prevPage + 1);
            }
        }, options);

        if (loader.current) {
            observer.observe(loader.current);
        }

        return () => {
            if (loader.current) {
                observer.unobserve(loader.current);
            }
        };
    }, [hasMore, loading]);

    useEffect(() => {
        if (page > 1) {
            fetchPosts(page);
        }
    }, [page, fetchPosts]);

    if (!userData) {
        return (
            <div className="w-full text-center py-8 text-gray-600">
                <p>Login to view your posts.</p>
            </div>
        );
    }

    return (
        <div className='w-full py-8'>
            <Container fluid>
                <div className='flex flex-wrap -mx-2'>
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post.$id} className='p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                                <PostCard {...post} />
                            </div>
                        ))
                    ) : (
                        !loading && <div className="w-full text-center py-8 text-gray-600">You have no posts yet.</div>
                    )}
                </div>

                {loading && (
                    <div className="w-full text-center py-4">
                        <p className="text-gray-500 font-semibold">Loading more posts...</p>
                    </div>
                )}
                {hasMore && !loading && <div ref={loader} className="w-full h-1 text-center"></div>}
                {!hasMore && !loading && posts.length > 0 && (
                    <div className="w-full text-center py-4 text-gray-500">
                        <p>You've reached the end of the posts!</p>
                    </div>
                )}
            </Container>
        </div>
    );
}

export default AllPosts;
