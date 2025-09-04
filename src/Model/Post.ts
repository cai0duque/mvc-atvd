// src/Model/Post.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import type { Post as PrismaPost } from "../generated/prisma/client.js";

export default class Post extends AbstractModel {
  public id?: number;
  public titulo!: string;
  public conteudo!: string;
  public userId!: number;
  public categoryId?: number | null; // <── novo
  public authorId?: number | null;   // <── novo
  public createdAt?: Date;
  public updatedAt?: Date;

  constructor() {
    super("post");
  }

  public static async findAll(): Promise<Post[]> {
    const rows = await Database.get().post.findMany({
      orderBy: { createdAt: "desc" },
    });
    return rows.map(Post.fromPrisma);
  }

  public static async findById(id: number): Promise<Post | null> {
    const row = await Database.get().post.findUnique({ where: { id } });
    return row ? Post.fromPrisma(row) : null;
  }

  public static async create(data: {
    titulo: string;
    conteudo: string;
    userId: number;
    categoryId?: number | null;
    authorId?: number | null;
  }): Promise<Post> {
    const row = await Database.get().post.create({ data });
    return Post.fromPrisma(row);
  }

  public static async update(
    id: number,
    data: Partial<Pick<Post, "titulo" | "conteudo" | "userId" | "categoryId" | "authorId">>
  ): Promise<Post> {
    const row = await Database.get().post.update({ where: { id }, data });
    return Post.fromPrisma(row);
  }

  public static async destroy(id: number): Promise<boolean> {
    await Database.get().post.delete({ where: { id } });
    return true;
  }

  private static fromPrisma(p: PrismaPost): Post {
    const post = new Post();
    post.id = p.id;
    post.titulo = p.titulo;
    post.conteudo = p.conteudo ?? "";
    post.userId = p.userId;
    post.categoryId = p.categoryId ?? null;
    post.authorId   = p.authorId ?? null;
    post.createdAt = p.createdAt;
    post.updatedAt = p.updatedAt;
    return post;
  }
}
