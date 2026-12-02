import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { UsersService } from "../services/users.service";

/** Maps user synchronization, profile, and preferences HTTP routes to UsersService. */
@Controller("api/users")
export class UsersController {
  /** Connects account routes to user persistence operations. */
  constructor(private readonly usersService: UsersService) {}

  /** Creates or refreshes a local user record from the verified auth profile. */
  @Post("sync")
  syncUser(@Body() body: { authId?: string; email: string; name?: string; avatarUrl?: string }) {
    return this.usersService.syncUser(body);
  }

  /** Returns a user's profile and stored preferences. */
  @Get(":id")
  getUser(@Param("id") id: string) {
    return this.usersService.getUser(id);
  }

  /** Saves preference changes and returns the persisted preferences. */
  @Patch(":id/preferences")
  savePreferences(
    @Param("id") id: string,
    @Body() body: { emailUpdates?: boolean; weeklySummary?: boolean; compactCards?: boolean; defaultLocation?: string },
  ) {
    return this.usersService.savePreferences(id, body);
  }
}
