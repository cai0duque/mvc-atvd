export declare abstract class AbstractModel {
    protected tableName: string;
    constructor(tableName: string);
    /** Delegate Prisma para a tabela */
    protected delegate(): any;
    load(where: Record<string, any>): Promise<this | null>;
    save(): Promise<this>;
    delete(): Promise<boolean>;
    getTableName(): string;
}
//# sourceMappingURL=AbstractModel.d.ts.map