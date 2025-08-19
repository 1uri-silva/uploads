import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";
import fastifyJWT from "@fastify/jwt";
import fastifyMultipart from "@fastify/multipart";
import Fastify from "fastify";
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from "fastify-type-provider-zod";

import { uploadRoute } from "./modules/upload/route/upload.route";
import { userRoute } from "./modules/user/routes/user.route";
import { zodErrorHandler } from "./shared/errors/zod-error";
import { enviroments } from "./shared/lib/validate-envs";

export const app = Fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

const allowHosts = [
	"http://localhost:3000",
	"http://127.0.0.1:3000",
	"http://localhost:5173",
	"http://127.0.0.1:5173",
	"http://localhost:3333",
	"http://127.0.0.1:3333",
];

app.register(fastifyCors, {
	origin: (origin, cb) => {
		if (!origin) return cb(new Error("Origin not exists in the Request Header"), false);

		if (allowHosts.includes(origin.trim())) return cb(null, true);

		return cb(new Error("Not allowed Origin Request Header"), false);
	},
	methods: ["OPTIONS", "POST", "GET"],
	allowedHeaders: [
		"Content-Type",
		"Access-Control-Allow-Origin",
		"Access-Control-Allow-Credentials",
		"Access-Control-Allow-Headers",
		"Access-Control-Allow-Methods",
	],
	credentials: true,
});

app.register(fastifyMultipart, {
	limits: {
		fileSize: 1024 * 1024 * 5, // 5MB
	},
});

// Register cookie plugin BEFORE JWT so JWT can read cookies
app.register(fastifyCookie, { secret: enviroments.SECRET_COOKIE })
app.register(fastifyJWT, {
  secret: enviroments.SECRET_JWT,
  cookie: {
    cookieName: "__auth",
    signed: false,
  },
})

app.setErrorHandler(zodErrorHandler)

app.register(uploadRoute);
app.register(userRoute);

app.get('/health',
	async (_, reply) => {
		await reply.status(200).send("Ok health")
		return;
	}
)
