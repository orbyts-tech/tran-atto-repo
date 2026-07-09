import type { Order, OrderStatus } from '@/domain/entities/Order';
import type {
  CreateOrderData,
  IOrderRepository,
} from '@/domain/repositories/IOrderRepository';
import { demoStore } from './demoStore';

export class DemoOrderRepository implements IOrderRepository {
  async getAllByClientCnpj(clientCnpj: string): Promise<Order[]> {
    return demoStore.getOrdersByClientCnpj(clientCnpj);
  }

  async getAll(): Promise<Order[]> {
    return demoStore.getOrders();
  }

  async getById(orderId: string): Promise<Order | null> {
    return demoStore.getOrderById(orderId);
  }

  async create(data: CreateOrderData): Promise<Order> {
    return demoStore.createOrder(data);
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<Order> {
    return demoStore.updateOrderStatus(orderId, status);
  }
}
