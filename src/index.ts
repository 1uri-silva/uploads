import { app } from "./app";
import { enviroments } from "./shared/lib/validate-envs";

app.listen({ port: enviroments.PORT, host: "0.0.0.0" })
	.then((host) => {
		console.log(`HTTP Server Running on host: ${host}`);
	})
	.catch(e => console.log(`Server is error on ${e}`))
	.finally(() => console.log('Is running'));
