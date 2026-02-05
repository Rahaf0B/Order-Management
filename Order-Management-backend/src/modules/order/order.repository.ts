import { SelectQueryBuilder } from "typeorm/query-builder/SelectQueryBuilder";
import { dataSource } from "../../config/database";
import { Order } from "./order.entity";

export class OrderRepository {
  private repo = dataSource.getRepository(Order);

  /**
   * Retrieves an order by its ID with the associated user data.
   * @param id - The ID of the order to retrieve.
   * @returns The order entity with user relationship loaded.
   * @throws EntityNotFoundError if the order with the given ID does not exist.
   */
  async getById(id: number): Promise<Order> {
    return await this.repo
      .createQueryBuilder('order')
      .leftJoinAndSelect("order.user", "u")
      .where("order.id = :id", { id })
      .getOneOrFail();
  }


  /**
   * Creates and saves a new order to the database.
   * @param orderData - Partial order data to create the order with.
   * @returns The created and saved order entity.
   */
  async createOrder(orderData: Partial<Order>): Promise<Order> {
    const order = this.repo.create(orderData);
    return await this.repo.save(order);
  }

  /**
   * Returns a query builder for orders belonging to a specific user.
   * The query builder can be further chained with pagination, filtering, etc.
   * Orders are joined with user data and sorted by creation date (newest first).
   * @param userId - The ID of the user whose orders to retrieve.
   * @returns A TypeORM SelectQueryBuilder instance.
   */
  getOrdersForUserQB(userId: number): SelectQueryBuilder<Order> {
    const qb = this.repo.createQueryBuilder("order")
      .leftJoinAndSelect("order.user", "u")
      .where("u.id = :userId", { userId })
      .orderBy("order.createdAt", "DESC");

    return qb;
  }


  /**
   * Gets the total count of orders for a specific user.
   * @param userId - The ID of the user.
   * @returns The total number of orders for the user.
   */
  async getCount(userId: number): Promise<number> {
    const qb = this.repo.createQueryBuilder("order")
      .leftJoinAndSelect("order.user", "u")
      .where("u.id = :userId", { userId })

    return await qb.getCount();
  }

  /**
   * Gets the count of orders grouped by status for a specific user.
   * Returns an array of objects with status and count for each status.
   * @param userId - The ID of the user.
   * @returns An array of objects containing status and count for each order status.
   */
  async getOrderCountByStatus(userId: number): Promise<any[]> {
    return await this.repo
      .createQueryBuilder("order")
      .select("order.status", "status")
      .addSelect("COUNT(order.id)", "count")
      .leftJoin("order.user", "u")
      .where("u.id = :userId", { userId })
      .groupBy("order.status")
      .getRawMany();

  }
}