import { Module } from '@nestjs/common';
import { DbService } from './db.service.js';
import { HealthController } from './health.controller.js';
import { ProductsController } from './products/products.controller.js';
import { ProductsService } from './products/products.service.js';

@Module({
  controllers: [ProductsController, HealthController],
  providers: [DbService, ProductsService],
})
export class AppModule {}
