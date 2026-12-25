import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
    {
      bodyParser: false,
    },
  );

  // Configure request body size limits.
  app.useBodyParser('json', {
    limit: '1mb',
  });

  app.useBodyParser('urlencoded', {
    extended: true,
    limit: '1mb',
  });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port', 3000);
  const corsOrigins = configService.get<string[]>(
    'app.corsOrigins',
    ['http://localhost:4200'],
  );

  // Apply HTTP security headers.
  app.use(helmet());

  // Configure Cross-Origin Resource Sharing.
  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 204,
  });

  // Apply validation and sanitization globally.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: false,
      },
    }),
  );

  // Enable graceful shutdown and NestJS lifecycle hooks.
  app.enableShutdownHooks();

  await app.listen(port);
}
await bootstrap();
