import { Injectable } from "@nestjs/common";
import { DatabaseService } from "./database.service";

/** Runs aggregate queries consumed by the admin dashboard overview. */
@Injectable()
export class AdminService {
  /** Injects the shared DB client that the admin summary reads from. */
  constructor(private readonly database: DatabaseService) {}

  /** Counts stores, categories, users, and reviews for GET /api/admin/summary. */
  async getSummary() {
    const [stores] = await this.database.sql`SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE open_now)::int AS open, ROUND(AVG(rating)::numeric, 1)::float AS rating FROM stores`;
    const [categories] = await this.database.sql`SELECT COUNT(*)::int AS total FROM categories`;
    const [users] = await this.database.sql`SELECT COUNT(*)::int AS total FROM users`;
    const [reviews] = await this.database.sql`SELECT COUNT(*)::int AS total FROM reviews`;
    return { stores, categories, users, reviews };
  }
}
