import type { RequestHandler } from "express";
import { z, type ZodTypeAny } from "zod";
import { badRequest } from "./errors";

type Schemas = {
  body?: ZodTypeAny;
  query?: ZodTypeAny;
  params?: ZodTypeAny;
};

const PARTS = ["params", "query", "body"] as const;

export function validate(schemas: Schemas): RequestHandler {
  return (req, _res, next) => {
    for (const part of PARTS) {
      const schema = schemas[part];
      if (!schema) continue;

      const result = schema.safeParse(req[part]);
      if (!result.success) {
        return next(badRequest("Validation failed", result.error.flatten().fieldErrors));
      }

      Object.defineProperty(req, part, { value: result.data, writable: true, configurable: true, enumerable: true });
    }
    next();
  };
}

export function uuidParams<K extends string>(...names: K[]) {
  const shape = Object.fromEntries(names.map((name) => [name, z.string().uuid(`${name} must be a valid id`)]));
  return z.object(shape as Record<K, z.ZodString>);
}
