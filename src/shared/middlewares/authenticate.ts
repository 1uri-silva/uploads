import type { FastifyReply, FastifyRequest } from "fastify";
import { ErrorREST, Errors } from "../errors/error";

export const middlewareAuth = async (request: FastifyRequest, reply: FastifyReply) => {
  try {
    // Verify JWT and populate request.user from the '__auth' cookie only
    await request.jwtVerify({ onlyCookie: true });
    return;
  } catch (e) {
    const err = e as Error;
    return reply
      .status(Errors.Unauthorized.status)
      .send(new ErrorREST(Errors.Unauthorized, err.message));
  }
}

