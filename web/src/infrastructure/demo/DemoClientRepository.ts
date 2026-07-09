import type { ClientAccessCredentials, ClientSummary } from '@/domain/entities/Client';
import type {
  IClientRepository,
  ProvisionClientInput,
} from '@/domain/repositories/IClientRepository';
import { formatCnpj, normalizeCnpj } from '@/domain/utils/cnpj';
import { demoStore } from './demoStore';

function generateDemoPassword(): string {
  return `Demo${Math.random().toString(36).slice(2, 8)}!`;
}

export class DemoClientRepository implements IClientRepository {
  async findByCnpj(clientCnpj: string): Promise<ClientSummary | null> {
    return demoStore.findClientByCnpj(clientCnpj);
  }

  async provisionClient(input: ProvisionClientInput): Promise<ClientAccessCredentials> {
    const normalizedCnpj = formatCnpj(normalizeCnpj(input.clientCnpj));
    const credentials: ClientAccessCredentials = {
      email: input.clientEmail.trim().toLowerCase(),
      password: generateDemoPassword(),
      companyName: input.companyName.trim(),
      clientCnpj: normalizedCnpj,
    };

    demoStore.addClient({
      email: credentials.email,
      companyName: credentials.companyName,
      clientCnpj: credentials.clientCnpj,
    });

    return credentials;
  }
}
