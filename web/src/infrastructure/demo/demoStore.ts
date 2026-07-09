import type { Order, OrderStatus } from '@/domain/entities/Order';
import type { ClientSummary } from '@/domain/entities/Client';
import { DEMO_CLIENT_CNPJ } from '@/core/config/firebaseConstants';
import { mockOrders } from '@/infrastructure/orders/mockOrders';
import { formatCnpj, normalizeCnpj } from '@/domain/utils/cnpj';

interface DemoStoreState {
  orders: Order[];
  clients: ClientSummary[];
  nextOrderSequence: number;
}

function createInitialState(): DemoStoreState {
  return {
    orders: mockOrders.map((order) => ({ ...order })),
    clients: [
      {
        email: 'cliente@demo.trancatto.com.br',
        companyName: 'Móveis Demo Ltda',
        clientCnpj: DEMO_CLIENT_CNPJ,
      },
    ],
    nextOrderSequence: 43,
  };
}

let store: DemoStoreState = createInitialState();

function sortOrdersByDate(orders: Order[]): Order[] {
  return [...orders].sort(
    (left, right) =>
      new Date(right.orderDate).getTime() - new Date(left.orderDate).getTime(),
  );
}

function normalizeClientCnpj(clientCnpj: string): string {
  return formatCnpj(normalizeCnpj(clientCnpj));
}

export const demoStore = {
  getOrders(): Order[] {
    return sortOrdersByDate(store.orders);
  },

  getOrdersByClientCnpj(clientCnpj: string): Order[] {
    const normalizedCnpj = normalizeClientCnpj(clientCnpj);
    return sortOrdersByDate(
      store.orders.filter((order) => order.clientCnpj === normalizedCnpj),
    );
  },

  getOrderById(orderId: string): Order | null {
    return store.orders.find((order) => order.id === orderId) ?? null;
  },

  createOrder(data: {
    clientCnpj: string;
    orderDate: string;
    estimatedValue: number;
    weightInKg: number;
    status: OrderStatus;
  }): Order {
    const order: Order = {
      id: `PED-2026-${String(store.nextOrderSequence).padStart(4, '0')}`,
      clientCnpj: normalizeClientCnpj(data.clientCnpj),
      orderDate: data.orderDate,
      estimatedValue: data.estimatedValue,
      weightInKg: data.weightInKg,
      status: data.status,
    };

    store.nextOrderSequence += 1;
    store.orders = [order, ...store.orders];

    return order;
  },

  updateOrderStatus(orderId: string, status: OrderStatus): Order {
    const index = store.orders.findIndex((order) => order.id === orderId);

    if (index === -1) {
      throw new Error('Pedido não encontrado.');
    }

    const updatedOrder = { ...store.orders[index], status };
    store.orders = store.orders.map((order) =>
      order.id === orderId ? updatedOrder : order,
    );

    return updatedOrder;
  },

  findClientByCnpj(clientCnpj: string): ClientSummary | null {
    const normalizedCnpj = normalizeClientCnpj(clientCnpj);
    return store.clients.find((client) => client.clientCnpj === normalizedCnpj) ?? null;
  },

  addClient(client: ClientSummary): ClientSummary {
    const normalizedClient = {
      ...client,
      clientCnpj: normalizeClientCnpj(client.clientCnpj),
    };

    store.clients = [...store.clients, normalizedClient];
    return normalizedClient;
  },

  reset(): void {
    store = createInitialState();
  },
};
