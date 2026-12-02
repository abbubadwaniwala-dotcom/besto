import { Controller, Get, Query } from "@nestjs/common";
import { CategoriesService } from "../services/categories.service";

/** Maps category HTTP requests onto CategoriesService operations. */
@Controller("api/categories")
export class CategoriesController {
  /** Connects category routes to the category directory service. */
  constructor(private readonly categoriesService: CategoriesService) {}

  /** Returns categories filtered by optional q and group query parameters. */
  @Get()
  getCategories(@Query("q") q?: string, @Query("group") group?: string) {
    return this.categoriesService.getCategories(q, group);
  }
}
