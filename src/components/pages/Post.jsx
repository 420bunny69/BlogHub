import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../../appwrite/config";
import { Button, Container } from "../../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { ID } from "appwrite";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);
    const [isFollowing, setIsFollowing] = useState(false);

    const isAuthor = post && userData ? post.userID === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPost(post);
                    if (userData && !isAuthor) {
                        appwriteService.isFollowing(userData.$id, post.userID)
                            .then(status => setIsFollowing(status));
                    }
                } else {
                    navigate("/");
                }
            });
        } else {
            navigate("/");
        }
    }, [slug, navigate, userData, isAuthor]);

    const deletePost = async () => {
        try {
            const status = await appwriteService.deletePost(post.$id);
            if (status) {
                if (post.featuredImage) {
                    await appwriteService.deleteFile(post.featuredImage);
                }
                navigate("/");
            } else {
                console.error("Failed to delete post from database.");
            }
        } catch (error) {
            console.error("Error during post deletion:", error);
        }
    };

    const handleFollow = async () => {
        if (userData) {
            await appwriteService.followUser(userData.$id, post.userID);
            setIsFollowing(true);
        }
    };

    const handleUnfollow = async () => {
        if (userData) {
            await appwriteService.unfollowUser(userData.$id, post.userID);
            setIsFollowing(false);
        }
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="flex flex-wrap md:flex-nowrap -mx-4">
                    <div className="w-full sm:w-1/3 lg:w-1/4 px-4 mb-8 sm:mb-0">
                        {post.featuredImage && (
                            <div className="mb-4">
                                <img
                                    src={appwriteService.getFile(post.featuredImage)}
                                    alt={post.title}
                                    className="w-full rounded-lg object-cover h-48 sm:h-auto sm:max-h-64"
                                />
                            </div>
                        )}

                        {post.userID && (
                            <div className="bg-gray-100 rounded-lg p-3 mb-4 text-gray-700 font-medium flex items-center justify-between">
                                <div>By: {post.authorName || post.userID}</div>
                                {userData && !isAuthor && (
                                    <Button
                                        onClick={isFollowing ? handleUnfollow : handleFollow}
                                        bgColor={isFollowing ? "bg-gray-400" : "bg-blue-500"}
                                        className="text-white text-sm"
                                    >
                                        {isFollowing ? "Unfollow" : "Follow"}
                                    </Button>
                                )}
                            </div>
                        )}

                        {isAuthor && (
                            <div className="flex flex-col sm:flex-row gap-2 justify-start">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-green-500">Edit</Button>
                                </Link>
                                <Button bgColor="bg-red-500" onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="w-full sm:w-2/3 lg:w-3/4 px-4">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">
                            {post.title}
                        </h1>
                        <div className="browser-css text-gray-700 leading-relaxed">
                            {parse(post.content)}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
}
