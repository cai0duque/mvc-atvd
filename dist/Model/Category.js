// src/Model/Category.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
export default class Category extends AbstractModel {
    constructor() {
        super("category");
    }
    static async findAll() {
        const rows = await Database.get().category.findMany({ orderBy: { nome: "asc" } });
        return rows.map(Category.fromPrisma);
    }
    static async findById(id) {
        const row = await Database.get().category.findUnique({ where: { id } });
        return row ? Category.fromPrisma(row) : null;
    }
    static async findBySlug(slug) {
        const row = await Database.get().category.findUnique({ where: { slug } });
        return row ? Category.fromPrisma(row) : null;
    }
    static async create(data) {
        const row = await Database.get().category.create({ data });
        return Category.fromPrisma(row);
    }
    static async update(id, data) {
        const row = await Database.get().category.update({ where: { id }, data });
        return Category.fromPrisma(row);
    }
    static async destroy(id) {
        await Database.get().category.delete({ where: { id } });
        return true;
    }
    static fromPrisma(c) {
        const cat = new Category();
        cat.id = c.id;
        cat.nome = c.nome;
        cat.slug = c.slug;
        return cat;
    }
}
//# sourceMappingURL=Category.js.map