import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { isDemoMode } from '@/core/config/demoMode';
import { TrancattoAuthLayout } from '@/components/landing/TrancattoAuthLayout';
import { LoginForm } from '@/presentation/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Entrar',
  description: 'Acesse sua conta no portal Trançatto para acompanhar pedidos e produção.',
};

export default function LoginPage() {
  if (isDemoMode()) {
    redirect('/dashboard');
  }

  return (
    <TrancattoAuthLayout
      title="Acessar minha conta"
      subtitle="Entre com CNPJ ou e-mail para acompanhar pedidos e produção em tempo real."
    >
      <LoginForm />
    </TrancattoAuthLayout>
  );
}
