import { Injectable } from "@nestjs/common";
import { DatabaseService } from "./database.service";

/** Owns category directory reads used by the categories API route. */
@Injectable()
export class CategoriesService {
  /** Injects the shared DB client used for category queries. */
  constructor(private readonly database: DatabaseService) {}

  /** Loads categories and applies optional text/group filters before returning rows. */
  async getCategories(q?: string, group?: string) {
    const rows = await this.database.sql`SELECT * FROM categories ORDER BY name`;
    return rows.filter((row) =>
      (!q || `${row.name} ${row.id}`.toLowerCase().includes(q.toLowerCase())) &&
      (!group || row.group === group),
    );
  }
}
