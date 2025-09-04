// src/Model/Author.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
/** Author separado de User (atende ao enunciado). */
export default class Author extends AbstractModel {
    constructor() {
        super("author");
    }
    static async findAll() {
        const rows = await Database.get().author.findMany({ orderBy: { nome: "asc" } });
        return rows.map(Author.fromPrisma);
    }
    static async create(data) {
        const row = await Database.get().author.create({ data });
        return Author.fromPrisma(row);
    }
    static async destroy(id) {
        await Database.get().author.delete({ where: { id } });
        return true;
    }
    static fromPrisma(a) {
        const author = new Author();
        author.id = a.id;
        author.nome = a.nome;
        return author;
    }
}
//# sourceMappingURL=Author.js.map