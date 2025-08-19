import "fastify"
import type { JWT } from '@fastify/jwt'

declare module 'fastify' {
  interface FastifyRequest {
    jwt: JWT
  }
  // interface FastifyInstance extends MiddlewareDecorators {
  // }

  // interface MiddlewareDecorators {
  //   authenticate: any
  // }
}
