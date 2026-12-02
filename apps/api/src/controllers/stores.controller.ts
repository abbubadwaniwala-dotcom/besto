import { Controller, Get, Param, Query } from "@nestjs/common";
import { StoresService } from "../services/stores.service";

/** Maps store collection and detail HTTP routes onto StoresService. */
@Controller("api/stores")
export class StoresController {
  /** Connects store routes to their database-backed service. */
  constructor(private readonly storesService: StoresService) {}

  /** Returns a filtered and paged store list for directory clients. */
  @Get()
  getStores(
    @Query("q") q?: string,
    @Query("category") category?: string,
    @Query("limit") limit = "200",
    @Query("offset") offset = "0",
  ) {
    return this.storesService.getStores(q, category, limit, offset);
  }

  /** Returns a single store with hours and review records for its detail page. */
  @Get(":id")
  getStore(@Param("id") id: string) {
    return this.storesService.getStore(id);
  }
}
