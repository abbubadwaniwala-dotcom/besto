import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AdminController } from "./controllers/admin.controller";
import { CategoriesController } from "./controllers/categories.controller";
import { StoresController } from "./controllers/stores.controller";
import { UsersController } from "./controllers/users.controller";
import { AdminService } from "./services/admin.service";
import { CategoriesService } from "./services/categories.service";
import { DatabaseService } from "./services/database.service";
import { StoresService } from "./services/stores.service";
import { UsersService } from "./services/users.service";

// Registers one controller and service per API domain. Domain services share the
// same DatabaseService instance so controllers never create their own DB clients.
@Module({
  controllers: [AppController, AdminController, CategoriesController, StoresController, UsersController],
  providers: [AppService, DatabaseService, AdminService, CategoriesService, StoresService, UsersService],
})
export class AppModule {}
