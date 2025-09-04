// src/Model/Author.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import type { Author as PrismaAuthor } from "../generated/prisma/client.js";

/** Author separado de User (atende ao enunciado). */
export default class Author extends AbstractModel {
  public id?: number;
  public nome!: string;

  constructor() {
    super("author");
  }

  public static async findAll(): Promise<Author[]> {
    const rows = await Database.get().author.findMany({ orderBy: { nome: "asc" } });
    return rows.map(Author.fromPrisma);
  }

  public static async create(data: { nome: string }): Promise<Author> {
    const row = await Database.get().author.create({ data });
    return Author.fromPrisma(row);
  }

  public static async destroy(id: number): Promise<boolean> {
    await Database.get().author.delete({ where: { id } });
    return true;
  }

  private static fromPrisma(a: PrismaAuthor): Author {
    const author = new Author();
    author.id = a.id;
    author.nome = a.nome;
    return author;
  }
}
