// src/Model/Category.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import type { Category as PrismaCategory } from "../generated/prisma/client.js";

export default class Category extends AbstractModel {
  public id?: number;
  public nome!: string;
  public slug!: string;

  constructor() {
    super("category");
  }

  public static async findAll(): Promise<Category[]> {
    const rows = await Database.get().category.findMany({ orderBy: { nome: "asc" } });
    return rows.map(Category.fromPrisma);
  }

  public static async findById(id: number): Promise<Category | null> {
    const row = await Database.get().category.findUnique({ where: { id } });
    return row ? Category.fromPrisma(row) : null;
  }

  public static async findBySlug(slug: string): Promise<Category | null> {
    const row = await Database.get().category.findUnique({ where: { slug } });
    return row ? Category.fromPrisma(row) : null;
  }

  public static async create(data: { nome: string; slug: string }): Promise<Category> {
    const row = await Database.get().category.create({ data });
    return Category.fromPrisma(row);
  }

  public static async update(id: number, data: Partial<Pick<Category, "nome" | "slug">>): Promise<Category> {
    const row = await Database.get().category.update({ where: { id }, data });
    return Category.fromPrisma(row);
  }

  public static async destroy(id: number): Promise<boolean> {
    await Database.get().category.delete({ where: { id } });
    return true;
  }

  private static fromPrisma(c: PrismaCategory): Category {
    const cat = new Category();
    cat.id = c.id;
    cat.nome = c.nome;
    cat.slug = c.slug;
    return cat;
  }
}
