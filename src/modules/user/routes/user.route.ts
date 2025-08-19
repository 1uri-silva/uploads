import { enviroments } from "@root/shared/lib/validate-envs";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from 'zod'
import { userRepository } from '../infra/respositories/user-repository';
import { BcryptHashProvider } from '../providers/bcrypt';
import { AuthenticateUserService } from "../services/authenticate-user-service";
import { CreateUserService } from "../services/create-user-service";

export const userRoute: FastifyPluginAsyncZod = async app => {
  app.post('/user/new', {
    schema: {
      body: z.object({
        username: z.string(),
        password: z.string(),
        email: z.string().email(),
      }),
      response: {
        201: z.object({
          id: z.string(),
          username: z.string(),
          email: z.string().email(),
        })
      }
    }
  },
    async (request, reply) => {
      const { password, username, email } = request.body

      const bcrypt = new BcryptHashProvider()
      const createUserService = new CreateUserService(userRepository, bcrypt)


      const user = await createUserService.execute({
        email,
        username,
        password
      })

      return reply.status(201).send(user)
    })

  app.post('/user/authenticate', {
    schema: {
      body: z.object({
        password: z.string(),
        email: z.string().email(),
      }),
      response: {
        200: z.object({
          user: z.object({
            id: z.string(),
            username: z.string(),
            email: z.string().email(),
          })
        })
      }
    }
  },
    async (request, reply) => {
      const { password, email } = request.body

      const bcrypt = new BcryptHashProvider()
      const createUserService = new AuthenticateUserService(userRepository, bcrypt)

      const { user } = await createUserService.execute({
        email,
        password
      })

      if (!user) return;

      const token = app.jwt.sign({ id: user.id })
      console.log(token)

      const host = request.headers.host;
      console.log(host)

      reply.status(200).setCookie('__auth', token, {
        path: '/',
        secure: enviroments.NODE_ENV  === 'production',
        httpOnly: true,
        sameSite: 'lax'
      }).send({
        user: {
          id: user.id,
          email: user.email,
          username: user.username
        }
      });
      return;

    })
}