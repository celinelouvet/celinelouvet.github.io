import * as React from 'react';

export function useNow() {
  const [now] = React.useState(() => new Date());
  return { now };
}
