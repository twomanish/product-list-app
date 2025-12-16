import { useCallback } from "react";

export function useTotalCount(list) {
  // Returns a memoized callback that returns list length
  return useCallback(() => list.length, [list]);
}
