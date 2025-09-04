// src/Model/AbstractModel.ts
import Database from "./Database.js";
export class AbstractModel {
    constructor(tableName) {
        this.tableName = tableName;
    }
    /** Delegate Prisma para a tabela */
    delegate() {
        const prisma = Database.get();
        const d = prisma[this.tableName];
        if (!d)
            throw new Error(`Delegate Prisma não encontrado para '${this.tableName}'`);
        return d;
    }
    async load(where) {
        const row = await this.delegate().findFirst({ where });
        if (!row)
            return null;
        Object.assign(this, row);
        return this;
    }
    async save() {
        const inst = this;
        const hasId = typeof inst.id === "number" && Number.isFinite(inst.id);
        const data = { ...inst };
        delete data.id;
        delete data.createdAt;
        delete data.updatedAt;
        const row = hasId
            ? await this.delegate().update({ where: { id: inst.id }, data })
            : await this.delegate().create({ data });
        Object.assign(this, row);
        return this;
    }
    async delete() {
        const inst = this;
        if (!inst.id)
            return false;
        await this.delegate().delete({ where: { id: inst.id } });
        return true;
    }
    getTableName() {
        return this.tableName;
    }
}
//# sourceMappingURL=AbstractModel.js.map