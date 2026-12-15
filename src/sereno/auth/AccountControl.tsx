import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { LogIn, LogOut, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSerenoAuth } from './AuthProvider';

export function AccountControl() {
  const { user, loading, signOut } = useSerenoAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (loading) return <span className="inline-flex h-10 w-10 items-center justify-center text-primary" role="status"><LoaderCircle className="size-4 animate-spin" /><span className="sr-only">Verificando conta</span></span>;
  if (!user) return <Button asChild variant="outline" size="sm" className="h-10"><Link to="/auth"><LogIn />Entrar</Link></Button>;
  return <div className="relative"><Button variant="outline" size="sm" className="h-10" title={`Sair da conta ${user.email ?? ''}`} disabled={busy} onClick={async () => {
    setBusy(true); setError('');
    try { await signOut(); } catch { setError('Não foi possível sair. Tente novamente.'); } finally { setBusy(false); }
  }}><LogOut />{busy ? 'Saindo...' : 'Sair'}</Button>{error && <p role="alert" className="absolute right-0 top-12 z-50 w-48 rounded-md border border-border bg-background p-3 text-xs text-destructive">{error}</p>}</div>;
}