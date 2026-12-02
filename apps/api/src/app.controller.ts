import { Controller, Get } from "@nestjs/common";
import { AppService } from "./app.service";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /** Handles GET / and delegates the health payload to AppService. */
  @Get()
  getHealth() {
    return this.appService.getHealth();
  }
}
