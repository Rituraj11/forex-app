import { useEffect, useState } from 'react';

/**
 * Incremental list reveal: show `pageSize` items, grow by `pageSize` per
 * "view more". Pass `resetKey` (e.g. search query) to snap back to the
 * first page whenever the underlying filter changes.
 */
export function usePagination<T>(items: T[], pageSize = 5, resetKey: unknown = null) {
  const [count, setCount] = useState(pageSize);

  useEffect(() => {
    setCount(pageSize);
  }, [pageSize, resetKey]);

  return {
    visible: items.slice(0, count),
    hasMore: items.length > count,
    remaining: Math.max(0, items.length - count),
    showMore: () => setCount((c) => c + pageSize),
  };
}
