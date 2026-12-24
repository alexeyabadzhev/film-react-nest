const CIRCULAR = '[Circular]';

export function safeStringify(value: unknown): string | undefined {
  const seen = new WeakSet<object>();

  try {
    return JSON.stringify(value, (_key, item: unknown) => {
      if (typeof item === 'bigint') {
        return item.toString();
      }

      if (item instanceof Error) {
        return {
          name: item.name,
          message: item.message,
          stack: item.stack,
        };
      }

      if (typeof item === 'object' && item !== null) {
        if (seen.has(item)) {
          return CIRCULAR;
        }
        seen.add(item);
      }

      return item;
    });
  } catch {
    return undefined;
  }
}
