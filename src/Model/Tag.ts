// src/Model/Tag.ts
import Database from "./Database.js";
import { AbstractModel } from "./AbstractModel.js";
import type { Tag as PrismaTag } from "../generated/prisma/client.js";

export default class Tag extends AbstractModel {
  public id?: number;
  public nome!: string;
  public slug!: string;

  constructor() {
    super("tag");
  }

  public static async findAll(): Promise<Tag[]> {
    const rows = await Database.get().tag.findMany({ orderBy: { nome: "asc" } });
    return rows.map(Tag.fromPrisma);
  }

  public static async create(data: { nome: string; slug: string }): Promise<Tag> {
    const row = await Database.get().tag.create({ data });
    return Tag.fromPrisma(row);
  }

  public static async destroy(id: number): Promise<boolean> {
    await Database.get().tag.delete({ where: { id } });
    return true;
  }

  private static fromPrisma(t: PrismaTag): Tag {
    const tag = new Tag();
    tag.id = t.id;
    tag.nome = t.nome;
    tag.slug = t.slug;
    return tag;
  }
}
