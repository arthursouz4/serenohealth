import { describe, expect, it } from 'vitest';
import { validateNewPassword } from '@/sereno/auth/validation';

describe('New account passwords', () => {
  it('rejects fewer than eight characters', () => {
    expect(validateNewPassword('1234567', '1234567')).not.toBeNull();
    expect(validateNewPassword('12345678', '12345678')).toBeNull();
  });
  it('requires matching confirmation', () => {
    expect(validateNewPassword('flower-2026', 'other-2026')).not.toBeNull();
    expect(validateNewPassword('flower-2026', 'flower-2026')).toBeNull();
  });
});