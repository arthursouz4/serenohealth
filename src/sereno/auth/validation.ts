export const MIN_PASSWORD_LENGTH = 8;

export function validateNewPassword(password: string, confirmation: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH) return 'Use uma senha com pelo menos 8 caracteres.';
  if (password !== confirmation) return 'As senhas precisam ser iguais.';
  return null;
}

export function authErrorMessage(message: string): string {
  if (/invalid login credentials/i.test(message)) return 'E-mail ou senha incorretos. Confira e tente novamente.';
  if (/email not confirmed/i.test(message)) return 'Confirme seu e-mail antes de entrar.';
  if (/already registered|already been registered/i.test(message)) return 'Este e-mail já possui uma conta. Use a aba Entrar.';
  if (/rate limit|too many|after .*seconds/i.test(message)) return 'Muitas tentativas. Aguarde um pouco antes de tentar novamente.';
  if (/fetch|network/i.test(message)) return 'Não foi possível conectar. Confira sua internet e tente novamente.';
  if (/password/i.test(message)) return 'Essa senha não foi aceita. Escolha uma senha mais forte.';
  return 'Não foi possível concluir. Tente novamente em alguns instantes.';
}