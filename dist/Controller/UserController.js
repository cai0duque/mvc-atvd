// src/Controller/PostController.ts
import {} from "express";
import Post from "../Model/Post.js";
import User from "../Model/User.js";
export default class UserController {
    constructor(req, res) {
        this.request = req;
        this.response = res;
    }
    async execute() {
        const users = await User.findAll();
        this.response.render("user.twig", { users: users ?? [] });
    }
}
//# sourceMappingURL=UserController.js.map