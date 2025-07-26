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
            {/* Main Flex Container for Two Columns */}
            <div className="flex flex-wrap -mx-4"> {/* Use -mx-4 for negative margin to compensate for column padding */}

                {/* Left Column (Image, Author, Buttons) */}
                {/* w-full for small screens, md:w-1/3 or lg:w-1/4 for larger screens */}
                <div className="w-full md:w-1/3 lg:w-1/4 px-4 mb-8 md:mb-0"> {/* Add padding px-4 for internal spacing */}
                    {/* Photo - conditionally render */}
                    {post.featuredImage && (
                        <div className="mb-4"> {/* Margin bottom for spacing */}
                            <img
                                src={appwriteService.getFile(post.featuredImage)}
                                alt={post.title}
                                className="w-full rounded-lg object-cover h-48 md:h-64 lg:h-72" // Adjust height as needed
                            />
                        </div>
                    )}

                    {/* By: Username */}
                    {post.userID && ( // Assuming post.userID is sufficient to determine if author info is present
                        <div className="bg-gray-100 rounded-lg p-3 mb-4 text-gray-700 font-medium">
                            By: {post.authorName || post.userID} {/* Assuming you might have an authorName, otherwise use userID */}
                        </div>
                    )}

                    {/* Edit and Delete Buttons */}
                    {isAuthor && (
                        <div className="flex flex-wrap gap-2 justify-start"> {/* Use gap for spacing between buttons */}
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500">Edit</Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>

                {/* Right Column (Description/Content) */}
                <div className="w-full md:w-2/3 lg:w-3/4 px-4"> {/* Takes remaining width */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">
                        {post.title}
                    </h1>
                    <div className="browser-css text-gray-700 leading-relaxed"> {/* Added text color and line height */}
                        {parse(post.content)}
                    </div>
                </div>
            </div>
        </Container>
    </div>
) : null;
}
