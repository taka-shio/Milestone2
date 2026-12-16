const { PrismaClient } = require('@prisma/client');

// すべてのルートで同じPrisma Clientを使う。
module.exports = new PrismaClient();
