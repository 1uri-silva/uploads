import "@fastify/jwt"

export interface JWTPayloadRequest {
  payload: any
  user: {
    id: string;
  }
}
declare module "@fastify/jwt" {
  interface FastifyJWT extends JWTPayloadRequest {
  }
}