// src/Model/Database.ts
import { PrismaClient } from "@prisma/client";
class Database {
    constructor() { }
    static async connect() {
        await this.prisma.$connect();
        console.log("✅ Conexão com SQLite/Prisma OK");
    }
    static get() {
        return this.prisma;
    }
}
Database.prisma = new PrismaClient();
export default Database;
//# sourceMappingURL=Database.js.map