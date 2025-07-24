import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../../appwrite/config";
import { Button, Container } from "../../components";
import parse from "html-react-parser"; // Make sure you have this installed: npm install html-react-parser
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    // FIX 1: Change post.userId to post.userID
    const isAuthor = post && userData ? post.userID === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    // FIX 2: Mark as async and await calls, add try...catch
    const deletePost = async () => {
        try {
            const status = await appwriteService.deletePost(post.$id);

            if (status) {
                // Only attempt to delete the file if the post was successfully deleted
                // And only if there was a featured image for this post
                if (post.featuredImage) {
                    await appwriteService.deleteFile(post.featuredImage);
                }
                navigate("/");
            } else {
                console.error("❌ Failed to delete post from database.");
                // alert("Failed to delete post. Please try again."); // Optional user feedback
            }
        } catch (error) {
            console.error("❌ Error during post deletion:", error);
            // alert("An error occurred while deleting the post."); // Optional user feedback
        }
    };

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    {/* FIX 3: Conditionally render image */}
                    {post.featuredImage && (
                        <img
                            src={appwriteService.getFile(post.featuredImage)}
                            alt={post.title}
                            className="rounded-xl"
                        />
                    )}

                    {isAuthor && (
                        <div className="absolute right-6 top-6">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500" className="mr-3">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <div className="browser-css">
                    {parse(post.content)}
                </div>
            </Container>
        </div>
    ) : null;
}
