import { DifficultyBadgePipe } from './difficulty-badge-pipe';

describe('DifficultyBadgePipe', () => {
  const pipe = new DifficultyBadgePipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should transform "facil" to "🟢 Fácil"', () => {
    expect(pipe.transform('facil')).toBe('🟢 Fácil');
  });

  it('should transform "medio" to "🟡 Médio"', () => {
    expect(pipe.transform('medio')).toBe('🟡 Médio');
  });

  it('should transform "dificil" to "🔴 Difícil"', () => {
    expect(pipe.transform('dificil')).toBe('🔴 Difícil');
  });

  it('should return empty string if input is undefined', () => {
    expect(pipe.transform(undefined)).toBe('');
  });
});
