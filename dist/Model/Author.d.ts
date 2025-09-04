import { AbstractModel } from "./AbstractModel.js";
/** Author separado de User (atende ao enunciado). */
export default class Author extends AbstractModel {
    id?: number;
    nome: string;
    constructor();
    static findAll(): Promise<Author[]>;
    static create(data: {
        nome: string;
    }): Promise<Author>;
    static destroy(id: number): Promise<boolean>;
    private static fromPrisma;
}
//# sourceMappingURL=Author.d.ts.map