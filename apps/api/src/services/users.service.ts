import { Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "./database.service";
import {
  presentPreferences,
  presentUser,
} from "../presenters/directory.presenter";

/** Owns account synchronization, profile reads, and preference persistence. */
@Injectable()
export class UsersService {
  /** Injects the shared DB client used by all user-related routes. */
  constructor(private readonly database: DatabaseService) {}

  /** Upserts a signed-in Supabase identity and ensures default preferences exist. */
  async syncUser(body: {
    authId?: string;
    email: string;
    name?: string;
    avatarUrl?: string;
  }) {
    if (!body?.email) throw new Error("email is required");
    const [user] = await this.database
      .sql`INSERT INTO users (auth_id,email,name,avatar_url) VALUES (${body.authId ?? null},${body.email},${body.name || body.email.split("@")[0]},${body.avatarUrl ?? null}) ON CONFLICT (email) DO UPDATE SET auth_id=EXCLUDED.auth_id,name=EXCLUDED.name,avatar_url=EXCLUDED.avatar_url,updated_at=now() RETURNING *`;
    await this.database
      .sql`INSERT INTO user_preferences (user_id) VALUES (${user.id}) ON CONFLICT (user_id) DO NOTHING`;
    return presentUser(user);
  }

  /** Loads a profile and its preference row, returning 404 for an unknown user. */
  async getUser(id: string) {
    const [user] = await this.database
      .sql`SELECT * FROM users WHERE id = ${Number(id)} LIMIT 1`;
    if (!user) throw new NotFoundException("User not found");
    const [preferences] = await this.database
      .sql`SELECT * FROM user_preferences WHERE user_id = ${user.id} LIMIT 1`;
    return {
      ...presentUser(user),
      preferences: presentPreferences(preferences),
    };
  }

  /** Verifies the user exists, then inserts or updates workspace preferences. */
  async savePreferences(
    id: string,
    body: {
      emailUpdates?: boolean;
      weeklySummary?: boolean;
      compactCards?: boolean;
      defaultLocation?: string;
    },
  ) {
    const userId = Number(id);
    const [user] = await this.database
      .sql`SELECT id FROM users WHERE id = ${userId} LIMIT 1`;
    if (!user) throw new NotFoundException("User not found");
    const [preferences] = await this.database
      .sql`INSERT INTO user_preferences (user_id,email_updates,weekly_summary,compact_cards,default_location) VALUES (${userId},${body.emailUpdates ?? true},${body.weeklySummary ?? true},${body.compactCards ?? false},${body.defaultLocation ?? "Indore"}) ON CONFLICT (user_id) DO UPDATE SET email_updates=EXCLUDED.email_updates,weekly_summary=EXCLUDED.weekly_summary,compact_cards=EXCLUDED.compact_cards,default_location=EXCLUDED.default_location,updated_at=now() RETURNING *`;
    return presentPreferences(preferences);
  }
}
