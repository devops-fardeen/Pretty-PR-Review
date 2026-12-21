import {PrismaPg} from "@prisma/adapter-pg";

const globalForPrisma = global as unknown as { prisma: PrismaClient | undefined };

function createPrismaClient(){
    const url = process.env.DATABASE_URL;
    if(!url) {
        throw new Error("No database URL");
    }

    const adapter = new PrismaPg({connectionString: url});
    return new PrismaClient({adapter});
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production'){
    globalForPrisma.prisma = prisma;
}