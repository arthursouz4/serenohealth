import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2, LoaderCircle, Mail, ShieldCheck } from 'lucide-react';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { useSerenoAuth } from './AuthProvider';
import { AuthLayout } from './AuthLayout';
import { GoogleMark } from './GoogleMark';
import { PasswordInput } from './PasswordInput';
import { authErrorMessage, MIN_PASSWORD_LENGTH, validateNewPassword } from './validation';

type Mode = 'login' | 'signup' | 'forgot';

export function AuthScreen() {
  const { user, loading, signOut } = useSerenoAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const changeMode = (next: Mode) => {
    setMode(next); setError(''); setSuccess(''); setPassword(''); setConfirmation('');
  };
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(''); setSuccess('');
    if (mode === 'signup') {
      const invalid = validateNewPassword(password, confirmation);
      if (invalid) { setError(invalid); return; }
    }
    setBusy(true);
    try {
      if (mode === 'forgot') {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (authError) throw authError;
        setSuccess('Se este e-mail tiver uma conta, você receberá um link para criar uma nova senha.');
      } else if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: window.location.origin } });
        if (authError) throw authError;
        setPassword(''); setConfirmation('');
        if (data.session) await navigate({ to: '/' });
        else setSuccess('Confira seu e-mail e siga o link de confirmação. Depois, volte para entrar no seu jardim.');
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        setPassword('');
        await navigate({ to: '/' });
      }
    } catch (caught) { setError(authErrorMessage(caught instanceof Error ? caught.message : '')); }
    finally { setBusy(false); }
  };
  const socialSignIn = async (provider: 'google' | 'lovable') => {
    setBusy(true); setError('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
      if (result.error) throw result.error;
      if (result.redirected) return;
      await navigate({ to: '/' });
    } catch (caught) { setError(authErrorMessage(caught instanceof Error ? caught.message : '')); }
    finally { setBusy(false); }
  };

  return <AuthLayout>
    {loading ? <div className="flex min-h-80 items-center justify-center" role="status"><LoaderCircle className="size-6 animate-spin text-primary" /><span className="sr-only">Verificando sua conta</span></div> : user ? <div className="space-y-6">
      <CheckCircle2 className="size-9 text-primary" />
      <h2 className="font-headline text-3xl">Você está em casa.</h2>
      <p className="break-all text-sm text-muted-foreground">Conectado como {user.email}</p>
      <Button asChild className="h-12 w-full"><Link to="/">Voltar ao Sereno <ArrowRight /></Link></Button>
      <Button variant="outline" className="h-12 w-full" disabled={busy} onClick={async () => { setBusy(true); try { await signOut(); } catch { setError('Não foi possível sair. Tente novamente.'); } finally { setBusy(false); } }}>Sair da conta</Button>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <PrivacyNote />
    </div> : <>
      <div className="mb-8 grid grid-cols-2 border-b border-border" role="tablist" aria-label="Entrada ou cadastro">
        <Button id="login-tab" role="tab" variant="ghost" aria-selected={mode !== 'signup'} aria-controls="auth-panel" disabled={busy} onClick={() => changeMode('login')} className={`sereno-auth-tab h-12 rounded-none ${mode !== 'signup' ? 'sereno-auth-tab-active' : ''}`}>Entrar</Button>
        <Button id="signup-tab" role="tab" variant="ghost" aria-selected={mode === 'signup'} aria-controls="auth-panel" disabled={busy} onClick={() => changeMode('signup')} className={`sereno-auth-tab h-12 rounded-none ${mode === 'signup' ? 'sereno-auth-tab-active' : ''}`}>Criar conta</Button>
      </div>
      <div id="auth-panel" role="tabpanel" aria-labelledby={mode === 'signup' ? 'signup-tab' : 'login-tab'}>
        <h2 className="font-headline text-3xl font-medium">{mode === 'signup' ? 'Vamos florescer?' : mode === 'forgot' ? 'Um novo acesso.' : 'Que bom ter você aqui.'}</h2>
        <p className="mb-7 mt-3 text-sm leading-6 text-muted-foreground">{mode === 'signup' ? 'Crie sua conta e dê boas-vindas a um novo começo.' : mode === 'forgot' ? 'Receba por e-mail um link para renovar sua senha.' : 'Entre e reserve um momento para você.'}</p>
        {success ? <div className="space-y-5" role="status">
          <div className="flex items-start gap-3 rounded-lg border border-border bg-secondary p-5"><Mail className="mt-1 size-5 shrink-0 text-primary" /><p className="text-sm leading-7">{success}</p></div>
          <Button variant="outline" className="h-12 w-full" onClick={() => changeMode('login')}>Voltar para entrar</Button>
        </div> : <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2"><Label htmlFor="auth-email">E-mail</Label><Input id="auth-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" className="h-12 bg-background" disabled={busy} /></div>
          {mode !== 'forgot' && <div className="space-y-2"><div className="flex items-center justify-between gap-2"><Label htmlFor="auth-password">Senha</Label>{mode === 'login' && <Button type="button" variant="link" className="h-auto p-0 text-xs" disabled={busy} onClick={() => changeMode('forgot')}>Esqueci minha senha</Button>}</div><PasswordInput id="auth-password" value={password} onChange={setPassword} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={mode === 'signup' ? MIN_PASSWORD_LENGTH : 1} />{mode === 'signup' && <p className="text-xs text-muted-foreground">Pelo menos 8 caracteres.</p>}</div>}
          {mode === 'signup' && <div className="space-y-2"><Label htmlFor="auth-confirm">Confirmar senha</Label><PasswordInput id="auth-confirm" value={confirmation} onChange={setConfirmation} autoComplete="new-password" /></div>}
          {error && <p role="alert" className="text-sm leading-6 text-destructive">{error}</p>}
          <Button type="submit" disabled={busy} className="h-12 w-full text-sm">{busy ? <><LoaderCircle className="animate-spin" />Aguarde...</> : <>{mode === 'signup' ? 'Criar minha conta' : mode === 'forgot' ? 'Enviar link de recuperação' : 'Entrar no meu jardim'}<ArrowRight /></>}</Button>
        </form>}
        {mode !== 'forgot' && !success && <>
          <div className="my-6 flex items-center gap-4 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />ou continue com<span className="h-px flex-1 bg-border" /></div>
          <div className="grid gap-3"><Button variant="outline" className="sereno-google-button h-12 w-full" disabled={busy} onClick={() => socialSignIn('google')}><GoogleMark />Continuar com Google</Button><Button variant="outline" className="h-12 w-full" disabled={busy} onClick={() => socialSignIn('lovable')}><LovableMark />Continuar com Lovable</Button></div>
        </>}
        {mode === 'forgot' && !success && <Button variant="link" disabled={busy} onClick={() => changeMode('login')} className="mt-4 w-full">Voltar para entrar</Button>}
        <PrivacyNote />
      </div>
    </>}
  </AuthLayout>;
}

function PrivacyNote() {
  return <p className="mt-7 flex items-start gap-2 border-t border-border pt-5 text-xs leading-6 text-muted-foreground"><ShieldCheck className="mt-1 size-4 shrink-0 text-primary" /><span>A conta guarda apenas seu acesso. Diário, hábitos e preferências continuam neste navegador e não são sincronizados entre contas ou aparelhos.</span></p>;
}