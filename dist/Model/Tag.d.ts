import { AbstractModel } from "./AbstractModel.js";
export default class Tag extends AbstractModel {
    id?: number;
    nome: string;
    slug: string;
    constructor();
    static findAll(): Promise<Tag[]>;
    static create(data: {
        nome: string;
        slug: string;
    }): Promise<Tag>;
    static destroy(id: number): Promise<boolean>;
    private static fromPrisma;
}
//# sourceMappingURL=Tag.d.ts.map