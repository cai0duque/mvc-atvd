// src/Model/Post.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
export default class Post extends AbstractModel {
    constructor() {
        super("post");
    }
    static async findAll() {
        const rows = await Database.get().post.findMany({
            orderBy: { createdAt: "desc" },
        });
        return rows.map(Post.fromPrisma);
    }
    static async findById(id) {
        const row = await Database.get().post.findUnique({ where: { id } });
        return row ? Post.fromPrisma(row) : null;
    }
    static async create(data) {
        const row = await Database.get().post.create({ data });
        return Post.fromPrisma(row);
    }
    static async update(id, data) {
        const row = await Database.get().post.update({ where: { id }, data });
        return Post.fromPrisma(row);
    }
    static async destroy(id) {
        await Database.get().post.delete({ where: { id } });
        return true;
    }
    static fromPrisma(p) {
        const post = new Post();
        post.id = p.id;
        post.titulo = p.titulo;
        post.conteudo = p.conteudo ?? "";
        post.userId = p.userId;
        post.categoryId = p.categoryId ?? null;
        post.authorId = p.authorId ?? null;
        post.createdAt = p.createdAt;
        post.updatedAt = p.updatedAt;
        return post;
    }
}
//# sourceMappingURL=Post.js.map