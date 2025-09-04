import { AbstractModel } from "./AbstractModel.js";
import Post from "./Post.js";
export default class User extends AbstractModel {
    id?: number;
    nome: string;
    posts: Post[];
    constructor();
    static findAll(): Promise<User[]>;
    static findById(id: number): Promise<User | null>;
    static create(data: {
        nome: string;
    }): Promise<User>;
    static update(id: number, data: Partial<Pick<User, "nome">>): Promise<User>;
    static destroy(id: number): Promise<boolean>;
    private static fromPrisma;
    private static fromPrismaWithPosts;
}
//# sourceMappingURL=User.d.ts.map