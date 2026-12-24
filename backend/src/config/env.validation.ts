import Joi from 'joi';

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
});