// src/Model/User.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import type { User as PrismaUser, Post as PrismaPost } from "../generated/prisma/client.js";
import Post from "./Post.js";

export default class User extends AbstractModel {
  public id?: number;
  public nome!: string;
  public posts: Post[] = [];

  constructor() {
    super("user");
  }

  // ------- static -------
  public static async findAll(): Promise<User[]> {
    const rows = await Database.get().user.findMany({ orderBy: { id: "asc" } });
    return rows.map(User.fromPrisma);
  }

  public static async findById(id: number): Promise<User | null> {
    const row = await Database.get().user.findUnique({
      where: { id },
      include: { posts: true },
    });
    return row ? User.fromPrismaWithPosts(row, row.posts as PrismaPost[]) : null;
  }

  public static async create(data: { nome: string }): Promise<User> {
    const row = await Database.get().user.create({ data });
    return User.fromPrisma(row);
  }

  public static async update(id: number, data: Partial<Pick<User, "nome">>): Promise<User> {
    const row = await Database.get().user.update({ where: { id }, data });
    return User.fromPrisma(row);
  }

  public static async destroy(id: number): Promise<boolean> {
    await Database.get().user.delete({ where: { id } });
    return true;
  }

  // ------- mappers -------
  private static fromPrisma(u: PrismaUser): User {
    const user = new User();
    user.id = u.id;
    user.nome = u.nome;
    return user;
  }

  private static fromPrismaWithPosts(u: PrismaUser, postsRaw: PrismaPost[]): User {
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
