import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query } from "appwrite";
const followsCollectionId = '688e423e003011b5842c';
export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userID, authorName }) {
        try {
            if (!userID) {
                throw new Error("ERROR: userID is required to create a post.");
            }

            const newDocumentId = ID.unique();

            const response = await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                newDocumentId,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    userID,
                    authorName,
                }
            );

            return response;
        } catch (error) {
            console.error("Appwrite service :: createPost :: error", error);
            throw error;
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            const response = await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                { title, content, featuredImage, status }
            );

            return response;
        } catch (error) {
            console.error("Appwrite service :: updatePost :: error", error);
            throw error;
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
            return true;
        } catch (error) {
            console.error("Appwrite service :: deletePost :: error", error);
            return false;
        }
    }

    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
        } catch (error) {
            console.error("Appwrite service :: getPost :: error", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries
            );
        } catch (error) {
            console.error("Appwrite service :: getPosts :: error", error);
            return false;
        }
    }

    async uploadFile(file) {
        try {
            const response = await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
            return response;
        } catch (error) {
            console.error("Appwrite service :: uploadFile :: error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch (error) {
            console.error("Appwrite service :: deleteFile :: error", error);
            return false;
        }
    }

    getFile(fileId) {
        return this.bucket.getFileView(conf.appwriteBucketId, fileId);
    }
}
async followUser(followerId, followingId)=> {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                followsCollectionId,
                ID.unique(),
                {
                    followerId,
                    followingId,
                }
            );
        } catch (error) {
            console.error("Appwrite service :: followUser :: error", error);
            throw error;
        }
    }

    async unfollowUser(followerId, followingId) {
        try {
            const followDocument = await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                followsCollectionId,
                [
                    Query.equal("followerId", followerId),
                    Query.equal("followingId", followingId),
                ]
            );
            if (followDocument.documents.length > 0) {
                return await this.databases.deleteDocument(
                    conf.appwriteDatabaseId,
                    followsCollectionId,
                    followDocument.documents[0].$id
                );
            }
        } catch (error) {
            console.error("Appwrite service :: unfollowUser :: error", error);
            return false;
        }
    }

    async isFollowing(followerId, followingId) {
        try {
            const response = await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                followsCollectionId,
                [
                    Query.equal("followerId", followerId),
                    Query.equal("followingId", followingId),
                    Query.limit(1) // Only need to find one document to confirm
                ]
            );
            return response.total > 0;
        } catch (error) {
            console.error("Appwrite service :: isFollowing :: error", error);
            return false;
        }
    }
const service = new Service();
export default service;


