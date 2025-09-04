// src/Controller/PostsController.ts
import { AbstractController } from "./AbstractController.js";
import Post from "../Model/Post.js";
export default class PostsController extends AbstractController {
    async execute() {
        const posts = await Post.findAll();
        this.render("post.twig", { posts: posts ?? [] });
    }
}
//# sourceMappingURL=PostController.js.map