// src/Model/AbstractModel.ts
import Database from "./Database.js";

export abstract class AbstractModel {
  protected tableName: string;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  /** Delegate Prisma para a tabela */
  protected delegate(): any {
    const prisma: any = Database.get();
    const d = prisma[this.tableName];
    if (!d) throw new Error(`Delegate Prisma não encontrado para '${this.tableName}'`);
    return d;
  }

  public async load(where: Record<string, any>): Promise<this | null> {
    const row = await this.delegate().findFirst({ where });
    if (!row) return null;
    Object.assign(this as any, row);
    return this;
  }

  public async save(): Promise<this> {
    const inst: any = this;
    const hasId = typeof inst.id === "number" && Number.isFinite(inst.id);

    const data: Record<string, any> = { ...inst };
    delete data.id;
    delete data.createdAt;
    delete data.updatedAt;

    const row = hasId
      ? await this.delegate().update({ where: { id: inst.id }, data })
      : await this.delegate().create({ data });

    Object.assign(this as any, row);
    return this;
  }

  public async delete(): Promise<boolean> {
    const inst: any = this;
    if (!inst.id) return false;
    await this.delegate().delete({ where: { id: inst.id } });
    return true;
  }

  public getTableName(): string {
    return this.tableName;
  }
}
