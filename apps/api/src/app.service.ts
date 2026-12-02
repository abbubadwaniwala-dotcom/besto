import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  /** Returns a lightweight service status used by health checks and the admin UI. */
  getHealth() {
    return { status: "ok", service: "besto-api" };
  }
}
