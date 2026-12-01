import { PrismaClient } from "@prisma/client";

// Bug #5: Perhatikan inisialisasi PrismaClient saat development (Hot Reload)
export const prisma = new PrismaClient();
