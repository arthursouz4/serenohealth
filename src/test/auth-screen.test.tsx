import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

const mocks = vi.hoisted(() => ({
  signUp: vi.fn(), signIn: vi.fn(), navigate: vi.fn(), reset: vi.fn(),
}));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: {
  signUp: mocks.signUp, signInWithPassword: mocks.signIn, resetPasswordForEmail: mocks.reset,
} } }));
vi.mock('@/integrations/lovable', () => ({ lovable: { auth: { signInWithOAuth: vi.fn() } } }));
vi.mock('@/sereno/auth/AuthProvider', () => ({ useSerenoAuth: () => ({ user: null, loading: false, signOut: vi.fn() }) }));
vi.mock('@/sereno/auth/AuthLayout', () => ({ AuthLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock('@tanstack/react-router', () => ({ useNavigate: () => mocks.navigate, Link: () => null }));
import { AuthScreen } from '@/sereno/auth/AuthScreen';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('Account access only', () => {
  it('creates an email/password account with no profile and waits for email confirmation', async () => {
    mocks.signUp.mockResolvedValue({ data: { session: null }, error: null });
    render(<AuthScreen />);
    fireEvent.click(screen.getByRole('tab', { name: 'Criar conta' }));
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Senha', { exact: true }), { target: { value: 'flower-2026' } });
    fireEvent.change(screen.getByLabelText('Confirmar senha'), { target: { value: 'flower-2026' } });
    fireEvent.click(screen.getByRole('button', { name: 'Criar minha conta' }));
    await waitFor(() => expect(mocks.signUp).toHaveBeenCalledWith({ email: 'test@example.com', password: 'flower-2026', options: { emailRedirectTo: window.location.origin } }));
    await waitFor(() => expect(screen.getByRole('status')).toBeInTheDocument());
    expect(mocks.navigate).not.toHaveBeenCalled();
  });
  it('returns to the garden only after successful email/password login', async () => {
    mocks.signIn.mockResolvedValue({ error: null });
    render(<AuthScreen />);
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Senha'), { target: { value: 'flower-2026' } });
    fireEvent.click(screen.getByRole('button', { name: 'Entrar no meu jardim' }));
    await waitFor(() => expect(mocks.signIn).toHaveBeenCalledWith({ email: 'test@example.com', password: 'flower-2026' }));
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: '/' }));
  });
  it('uses the dedicated public reset page for email recovery', async () => {
    mocks.reset.mockResolvedValue({ error: null });
    render(<AuthScreen />);
    fireEvent.click(screen.getByRole('button', { name: 'Esqueci minha senha' }));
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'test@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar link de recuperação' }));
    await waitFor(() => expect(mocks.reset).toHaveBeenCalledWith('test@example.com', { redirectTo: `${window.location.origin}/reset-password` }));
  });
});