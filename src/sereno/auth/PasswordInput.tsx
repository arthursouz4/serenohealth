import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function PasswordInput({ id, value, onChange, autoComplete, minLength }: {
  id: string; value: string; onChange: (value: string) => void;
  autoComplete: string; minLength?: number;
}) {
  const [visible, setVisible] = useState(false);
  return <div className="relative">
    <Input id={id} type={visible ? 'text' : 'password'} required value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} minLength={minLength} className="h-12 bg-background pr-12" />
    <Button type="button" variant="ghost" size="icon" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'} title={visible ? 'Ocultar senha' : 'Mostrar senha'} className="absolute right-1 top-1.5 text-muted-foreground">{visible ? <EyeOff /> : <Eye />}</Button>
  </div>;
}