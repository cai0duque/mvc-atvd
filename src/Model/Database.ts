// src/Model/Database.ts
import { PrismaClient } from "@prisma/client";

export default class Database {
  public static prisma: PrismaClient = new PrismaClient();
  private constructor() {}

  public static async connect(): Promise<void> {
    await this.prisma.$connect();
    console.log("✅ Conexão com SQLite/Prisma OK");
  }

  public static get() {
    return this.prisma;
  }
}