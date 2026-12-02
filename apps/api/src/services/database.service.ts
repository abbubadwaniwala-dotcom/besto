import { Injectable } from "@nestjs/common";
import postgres from "postgres";

/** Supplies the shared Postgres tagged-template client to every domain service. */
@Injectable()
export class DatabaseService {
  /** The single connection pool used by all route-backed domain services. */
  readonly sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/besto");
}
