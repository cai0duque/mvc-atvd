import { AbstractModel } from "./AbstractModel.js";
export default class Post extends AbstractModel {
    id?: number;
    titulo: string;
    conteudo: string;
    userId: number;
    categoryId?: number | null;
    authorId?: number | null;
    createdAt?: Date;
    updatedAt?: Date;
    constructor();
    static findAll(): Promise<Post[]>;
    static findById(id: number): Promise<Post | null>;
    static create(data: {
        titulo: string;
        conteudo: string;
        userId: number;
        categoryId?: number | null;
        authorId?: number | null;
    }): Promise<Post>;
    static update(id: number, data: Partial<Pick<Post, "titulo" | "conteudo" | "userId" | "categoryId" | "authorId">>): Promise<Post>;
    static destroy(id: number): Promise<boolean>;
    private static fromPrisma;
}
//# sourceMappingURL=Post.d.ts.map