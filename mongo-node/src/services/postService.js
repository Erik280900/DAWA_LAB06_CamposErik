import postRepository from "../repositories/postRepository.js";
import userRepository from "../repositories/userRepository.js";

class PostService {
    async createPost(userId, postData) {
        const user = await userRepository.findById(userId);
        if (!user) throw new Error("Usuario no encontrado");

        // Convierte hashtags en array si vienen como string separado por comas
        if (typeof postData.hashtags === "string") {
            postData.hashtags = postData.hashtags.split(",").map(h => h.trim());
        }

        return await postRepository.create({ ...postData, user: user._id });
    }

    async getPosts() {
        return await postRepository.findAll();
    }

    async getPostsByUser(userId) {
        return await postRepository.findByUser(userId);
    }

    async updatePost(postId, postData) {
        const updatedPost = await postRepository.update(postId, postData);
        if (!updatedPost) throw new Error("Post no encontrado");
        return updatedPost;
    }

    async deletePost(postId) {
        const deleted = await postRepository.delete(postId);
        if (!deleted) throw new Error("Post no encontrado");
        return deleted;
    }

    async getPostById(id) {
        return await postRepository.findById(id);
    }
}

export default new PostService();
