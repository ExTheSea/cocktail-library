import { DestroyRef, effect, inject, signal, WritableSignal } from '@angular/core';

/**
 * A signal kept in localStorage, so it survives a reload and stays in step between tabs.
 * Must be called in an injection context.
 */
export function storedSignal<T>(
  key: string,
  initial: T,
  isValid: (value: unknown) => boolean,
): WritableSignal<T> {
  const parse = (text: string | null): T => {
    try {
      const value: unknown = JSON.parse(text ?? 'null');
      return isValid(value) ? (value as T) : initial;
    } catch {
      return initial;
    }
  };
  const read = () => {
    try {
      return parse(localStorage.getItem(key));
    } catch {
      return initial; // Storage is blocked; carry on in memory.
    }
  };

  const state = signal<T>(read());

  effect(() => {
    const text = JSON.stringify(state());
    try {
      localStorage.setItem(key, text);
    } catch {
      // Storage is blocked or full; carry on in memory.
    }
  });

  const onStorage = (event: StorageEvent) => {
    if (event.key === key) state.set(parse(event.newValue));
  };
  window.addEventListener('storage', onStorage);
  inject(DestroyRef).onDestroy(() => window.removeEventListener('storage', onStorage));

  return state;
}
