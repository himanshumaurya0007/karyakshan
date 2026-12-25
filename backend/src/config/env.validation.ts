import Joi from 'joi';

/**
 * Validates PostgreSQL connection strings using Node.js URL parsing.
 * Joi's built-in URI validator can reject valid PostgreSQL connection strings.
 */
function validatePostgresUrl(
  value: string,
  helpers: Joi.CustomHelpers,
): string | Joi.ErrorReport {
  try {
    const url = new URL(value);

    const isValidProtocol =
      url.protocol === 'postgresql:' || url.protocol === 'postgres:';

    const hasRequiredConnectionDetails =
      Boolean(url.hostname) &&
      Boolean(url.username) &&
      Boolean(url.password) &&
      url.pathname.length > 1;

    if (!isValidProtocol || !hasRequiredConnectionDetails) {
      return helpers.error('any.invalid');
    }

    return value;
  } catch {
    return helpers.error('any.invalid');
  }
}

/**
 * Validates Redis connection strings.
 */
function validateRedisUrl(
  value: string,
  helpers: Joi.CustomHelpers,
): string | Joi.ErrorReport {
  try {
    const url = new URL(value);

    const isValidProtocol =
      url.protocol === 'redis:' || url.protocol === 'rediss:';

    const hasRequiredConnectionDetails =
      Boolean(url.hostname) && Boolean(url.password);

    if (!isValidProtocol || !hasRequiredConnectionDetails) {
      return helpers.error('any.invalid');
    }

    return value;
  } catch {
    return helpers.error('any.invalid');
  }
}

export const environmentValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  PORT: Joi.number()
    .port()
    .default(3000),

  CORS_ORIGINS: Joi.string()
    .default('http://localhost:4200'),

  RATE_LIMIT_TTL: Joi.number()
    .integer()
    .min(1000)
    .default(60000),

  RATE_LIMIT_LIMIT: Joi.number()
    .integer()
    .min(1)
    .default(100),

  DATABASE_URL: Joi.string()
    .custom(validatePostgresUrl, 'PostgreSQL URL validation')
    .required(),

  MIGRATION_DATABASE_URL: Joi.string()
    .custom(validatePostgresUrl, 'PostgreSQL URL validation')
    .required(),

  REDIS_URL: Joi.string()
    .custom(validateRedisUrl, 'Redis URL validation')
    .allow('')
    .optional(),
});
