// src/Model/Tag.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
export default class Tag extends AbstractModel {
    constructor() {
        super("tag");
    }
    static async findAll() {
        const rows = await Database.get().tag.findMany({ orderBy: { nome: "asc" } });
        return rows.map(Tag.fromPrisma);
    }
    static async create(data) {
        const row = await Database.get().tag.create({ data });
        return Tag.fromPrisma(row);
    }
    static async destroy(id) {
        await Database.get().tag.delete({ where: { id } });
        return true;
    }
    static fromPrisma(t) {
        const tag = new Tag();
        tag.id = t.id;
        tag.nome = t.nome;
        tag.slug = t.slug;
        return tag;
    }
}
//# sourceMappingURL=Tag.js.map