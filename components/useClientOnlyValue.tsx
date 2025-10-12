import { useEffect, useState } from 'react';

/**
 * Returns a value that is only available on the client side.
 * This is useful for preventing hydration mismatches.
 */
export function useClientOnlyValue<T>(client: T, server: T): T {
  const [value, setValue] = useState(server);

  useEffect(() => {
    setValue(client);
  }, [client]);

  return value;
}


