import { Injectable, NotFoundException } from '@nestjs/common';
import { DbService } from '../db.service.js';

const SELECT_PRODUCT = `
  SELECT p.id, p.name, p.description, p.price_cents AS "priceCents", p.stock, c.name AS category
  FROM products p
  JOIN categories c ON c.id = p.category_id
`;

@Injectable()
export class ProductsService {
  constructor(private readonly db: DbService) {}

  async list(q?: string) {
    const { rows } = await this.db.query(
      `${SELECT_PRODUCT}
       WHERE ($1::text IS NULL OR p.name ILIKE '%' || $1 || '%')
       ORDER BY p.id
       LIMIT 50`,
      [q?.trim() || null],
    );
    return rows;
  }

  async findOne(id: number) {
    const { rows } = await this.db.query(`${SELECT_PRODUCT} WHERE p.id = $1`, [id]);
    if (!rows[0]) throw new NotFoundException('Product not found');
    return rows[0];
  }
}
