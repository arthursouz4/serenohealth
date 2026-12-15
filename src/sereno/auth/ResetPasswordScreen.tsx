import { useEffect, useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { AuthLayout } from './AuthLayout';
import { PasswordInput } from './PasswordInput';
import { authErrorMessage, MIN_PASSWORD_LENGTH, validateNewPassword } from './validation';

const RECOVERY_KEY = 'sereno-password-recovery';

export function ResetPasswordScreen() {
  const [ready, setReady] = useState(false);
  const [checked, setChecked] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    let active = true;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const isRecovery = hash.get('type') === 'recovery' || sessionStorage.getItem(RECOVERY_KEY) === 'true';
    if (hash.get('type') === 'recovery') sessionStorage.setItem(RECOVERY_KEY, 'true');
    void supabase.auth.getUser().then(({ data }) => {
      if (active) { setReady(isRecovery && Boolean(data.user)); setChecked(true); }
    }).catch(() => { if (active) setChecked(true); });
    return () => { active = false; };
  }, []);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError('');
    const invalid = validateNewPassword(password, confirmation);
    if (invalid) { setError(invalid); return; }
    setBusy(true);
    try {
      const { error: authError } = await supabase.auth.updateUser({ password });
      if (authError) throw authError;
      sessionStorage.removeItem(RECOVERY_KEY);
      setPassword(''); setConfirmation(''); setDone(true);
    } catch (caught) { setError(authErrorMessage(caught instanceof Error ? caught.message : '')); }
    finally { setBusy(false); }
  };
  return <AuthLayout><h2 className="font-headline text-3xl">Renove sua senha.</h2>
    {!checked ? <LoaderCircle aria-label="Verificando link" className="my-8 animate-spin text-primary" /> : done ? <div role="status" className="mt-6 space-y-5"><p className="text-sm leading-7">Sua senha foi atualizada. Seu jardim está esperando.</p><Button asChild className="h-12 w-full"><Link to="/">Voltar ao Sereno</Link></Button></div> : !ready ? <div className="mt-6 space-y-5"><p className="text-sm leading-7 text-muted-foreground">Abra o link recebido por e-mail para escolher sua nova senha. Se o link expirou, solicite outro na tela de entrada.</p><Button asChild variant="outline" className="h-12 w-full"><Link to="/auth">Ir para entrar</Link></Button></div> : <form className="mt-6 space-y-5" onSubmit={submit}>
      <p className="text-sm leading-7 text-muted-foreground">Escolha uma senha com pelo menos 8 caracteres.</p>
      <div className="space-y-2"><Label htmlFor="new-password">Nova senha</Label><PasswordInput id="new-password" value={password} onChange={setPassword} autoComplete="new-password" minLength={MIN_PASSWORD_LENGTH} /></div>
      <div className="space-y-2"><Label htmlFor="confirm-password">Confirmar nova senha</Label><PasswordInput id="confirm-password" value={confirmation} onChange={setConfirmation} autoComplete="new-password" /></div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button disabled={busy} className="h-12 w-full" type="submit">{busy ? 'Atualizando...' : 'Salvar nova senha'}</Button>
    </form>}
  </AuthLayout>;
}