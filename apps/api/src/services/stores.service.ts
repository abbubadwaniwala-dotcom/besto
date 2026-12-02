import { Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "./database.service";
import { presentStore } from "../presenters/directory.presenter";

/** Owns store directory and detail reads for the stores API routes. */
@Injectable()
export class StoresService {
  /** Injects the shared DB client used to load stores, hours, and reviews. */
  constructor(private readonly database: DatabaseService) {}

  /** Filters and pages stores, joins matching hours, and formats rows for clients. */
  async getStores(q?: string, category?: string, limit = "200", offset = "0") {
    const rows = await this.database.sql`SELECT * FROM stores ORDER BY name`;
    const filtered = rows.filter((row) =>
      (!q || `${row.name} ${row.address} ${row.code}`.toLowerCase().includes(q.toLowerCase())) &&
      (!category || row.category_id === category || row.type.toLowerCase() === category.toLowerCase()),
    );
    const start = Math.max(Number.parseInt(offset, 10) || 0, 0);
    const count = Math.min(Math.max(Number.parseInt(limit, 10) || 200, 1), 500);
    const page = filtered.slice(start, start + count);
    const hours = await this.database.sql`SELECT store_id, opens_at, closes_at FROM store_hours ORDER BY day_of_week`;
    return page.map((row) => presentStore(
      row,
      hours.filter((hour) => hour.store_id === row.id).slice(0, 1)
        .map((hour) => `Daily ${hour.opens_at}–${hour.closes_at}`),
    ));
  }

  /** Loads one store plus reviews and hours; throws 404 when the ID is unknown. */
  async getStore(id: string) {
    const [row] = await this.database.sql`SELECT * FROM stores WHERE id = ${id} LIMIT 1`;
    if (!row) throw new NotFoundException("Store not found");
    const storeReviews = await this.database.sql`SELECT * FROM reviews WHERE store_id = ${id} ORDER BY created_at DESC`;
    const [hours] = await this.database.sql`SELECT opens_at, closes_at FROM store_hours WHERE store_id = ${id} ORDER BY day_of_week LIMIT 1`;
    return {
      ...presentStore(row, hours ? [`Daily ${hours.opens_at}–${hours.closes_at}`] : []),
      reviewRecords: storeReviews,
    };
  }
}
