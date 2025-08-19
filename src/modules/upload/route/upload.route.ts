import { middlewareAuth } from "@root/shared/middlewares/authenticate";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { uploadRepository } from "../infra/repositories/upload-repository";
import { CreateUploadService } from "../services/create-upload-service";
import { DeleteFileUploadService } from "../services/delete-upload-service";
import { R2StorageProvider } from "../storage/providers/cloudflare/r2";

const MAXIMUM_FILE_SIZE_IN_BYTE = 1024 * 1024 * 4; //4mb

export const uploadRoute: FastifyPluginAsyncZod =
	async app => {
		app.post("/file/upload", { preHandler: [middlewareAuth] }, async (request, reply) => {
			const { id: userId } = request.user

			const file = await request.file({
				limits: { fileSize: MAXIMUM_FILE_SIZE_IN_BYTE }
			});

			if (!file) {
				return reply.status(400).send({ message: 'Invalid file provided.' })
			}

			const { filename, mimetype } = file;


			if (file.file.truncated) {
				return reply.status(400).send({ message: `File size must be a maximum of ${MAXIMUM_FILE_SIZE_IN_BYTE}MB..` })

			}
			const contentStream = await file.toBuffer()

			const r2StorageProvider = new R2StorageProvider()

			const uploadService = new CreateUploadService(uploadRepository)

			const { filenamekey, url } = await r2StorageProvider.uploadFileStream({
				path: filename,
				contentType: mimetype,
				stream: contentStream,
			})

			await uploadService.execute({ filenamekey, userId })

			return reply.send({
				message: "Files uploaded successfully",
				data: {
					url,
					filenamekey,
				}
			});
		});

		app.delete('/:filename_id/delete', {
			preHandler: [middlewareAuth],
			schema: {
				params: z.object({
					filename_id: z.string(),
				}),
			}
		},

			async (request, reply) => {
				const { filename_id } = request.params;
				const { id: userId } = request.user

				const r2StorageProvider = new R2StorageProvider()

				const deleteFileService = new DeleteFileUploadService(uploadRepository)

				await r2StorageProvider.deleteFileStream(filename_id)

				await deleteFileService.execute({ filenamekey: filename_id, userId })

				return reply.status(200).send({
					message: 'File deleted successfully'
				})


			}
		)
	}


