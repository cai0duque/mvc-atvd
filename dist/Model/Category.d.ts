import { AbstractModel } from "./AbstractModel.js";
export default class Category extends AbstractModel {
    id?: number;
    nome: string;
    slug: string;
    constructor();
    static findAll(): Promise<Category[]>;
    static findById(id: number): Promise<Category | null>;
    static findBySlug(slug: string): Promise<Category | null>;
    static create(data: {
        nome: string;
        slug: string;
    }): Promise<Category>;
    static update(id: number, data: Partial<Pick<Category, "nome" | "slug">>): Promise<Category>;
    static destroy(id: number): Promise<boolean>;
    private static fromPrisma;
}
//# sourceMappingURL=Category.d.ts.map