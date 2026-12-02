import { Controller, Get } from "@nestjs/common";
import { AdminService } from "../services/admin.service";

/** Exposes aggregate endpoints used by administrative screens. */
@Controller("api/admin")
export class AdminController {
  /** Connects admin HTTP routes to the admin aggregate service. */
  constructor(private readonly adminService: AdminService) {}

  /** Returns overview counts and store rating through AdminService. */
  @Get("summary")
  getSummary() {
    return this.adminService.getSummary();
  }
}
