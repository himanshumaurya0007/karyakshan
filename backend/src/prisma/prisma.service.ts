import { Injectable, OnModuleInit, OnModuleDestroy, } from '@nestjs/common';

import { db as prismaClient } from './db.js';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  // Reuse the single Prisma client instance.
  readonly db = prismaClient;

  // Establish the database connection during application startup.
  async onModuleInit(): Promise<void> {
    await this.db.connect();
  }

  // Release the database connection during application shutdown.
  async onModuleDestroy(): Promise<void> {
    await this.db.close();
  }
}