// src/Model/User.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import Post from "./Post.js";
export default class User extends AbstractModel {
    constructor() {
        super("user");
        this.posts = [];
    }
    // ------- static -------
    static async findAll() {
        const rows = await Database.get().user.findMany({ orderBy: { id: "asc" } });
        return rows.map(User.fromPrisma);
    }
    static async findById(id) {
        const row = await Database.get().user.findUnique({
            where: { id },
            include: { posts: true },
        });
        return row ? User.fromPrismaWithPosts(row, row.posts) : null;
    }
    static async create(data) {
        const row = await Database.get().user.create({ data });
        return User.fromPrisma(row);
    }
    static async update(id, data) {
        const row = await Database.get().user.update({ where: { id }, data });
        return User.fromPrisma(row);
    }
    static async destroy(id) {
        await Database.get().user.delete({ where: { id } });
        return true;
    }
    // ------- mappers -------
    static fromPrisma(u) {
        const user = new User();
        user.id = u.id;
        user.nome = u.nome;
        return user;
    }
    static fromPrismaWithPosts(u, postsRaw) {
        const user = User.fromPrisma(u);
        user.posts = postsRaw.map((p) => {
            const post = new Post();
            post.id = p.id;
            post.titulo = p.titulo;
            post.conteudo = p.conteudo ?? "";
            post.userId = p.userId;
            post.createdAt = p.createdAt;
            post.updatedAt = p.updatedAt;
            return post;
        });
        return user;
    }
}
//# sourceMappingURL=User.js.map