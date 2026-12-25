import 'dotenv/config';

import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

// Prisma schema operations must use the dedicated migration account.
const migrationDatabaseUrl = process.env['MIGRATION_DATABASE_URL'];

if (!migrationDatabaseUrl) {
  throw new Error(
    'MIGRATION_DATABASE_URL is required for Prisma schema operations.',
  );
}

export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: migrationDatabaseUrl,
    },
  }),
});
