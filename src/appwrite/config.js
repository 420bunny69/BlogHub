import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query } from "appwrite";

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

    async createPost({ title, slug, content, featuredImage, status, userID }) {
        try {
            if (!userID) {
                throw new Error("❌ ERROR: userID is required to create a post.");
            }

            // Ensure `slug` is Appwrite ID-compatible or generate a unique one
            const documentId = slug.match(/^[a-zA-Z0-9._-]+$/) ? slug : ID.unique();

            console.log("🚀 Creating post with:", { slug: documentId, userID });

            const response = await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                documentId,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userID, // Changed `userId` to `userID` for consistency
                }
            );

            console.log("✅ Post created successfully:", response);
            return response;
        } catch (error) {
            console.error("❌ Appwrite service :: createPost :: error", error);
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

            console.log("✅ Post updated successfully:", response);
            return response;
        } catch (error) {
            console.error("❌ Appwrite service :: updatePost :: error", error);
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
            console.log("🗑️ Post deleted successfully:", slug);
            return true;
        } catch (error) {
            console.error("❌ Appwrite service :: deletePost :: error", error);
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
            console.error("❌ Appwrite service :: getPost :: error", error);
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
            console.error("❌ Appwrite service :: getPosts :: error", error);
            return false;
        }
    }

    // File upload service
    async uploadFile(file) {
        try {
            const response = await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
            console.log("📤 File uploaded successfully:", response);
            return response;
        } catch (error) {
            console.error("❌ Appwrite service :: uploadFile :: error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
            console.log("🗑️ File deleted successfully:", fileId);
            return true;
        } catch (error) {
            console.error("❌ Appwrite service :: deleteFile :: error", error);
            return false;
        }
    }

    // RENAMED and CHANGED from getFilePreview to getFile for direct file view
    getFile(fileId) {
        return this.bucket.getFileView(conf.appwriteBucketId, fileId);
    }
}

const service = new Service();
export default service;


