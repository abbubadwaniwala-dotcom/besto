import "reflect-metadata";
import { resolve } from "node:path";
import { NestFactory } from "@nestjs/core";

// Load the monorepo environment before Nest modules initialize their providers.
process.loadEnvFile(resolve(__dirname, "../../../.env"));

/** Creates the Nest application, enables local frontend CORS, and opens its HTTP port. */
async function bootstrap() {
  const { AppModule } = await import("./app.module.js");
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: [
      "http://localhost:4173",
      "http://127.0.0.1:4173",
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:4174",
      "http://127.0.0.1:4174",
    ],
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
