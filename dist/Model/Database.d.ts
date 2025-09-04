import { PrismaClient } from "@prisma/client";
export default class Database {
    static prisma: PrismaClient;
    private constructor();
    static connect(): Promise<void>;
    static get(): PrismaClient<import("@prisma/client").Prisma.PrismaClientOptions, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
//# sourceMappingURL=Database.d.ts.map