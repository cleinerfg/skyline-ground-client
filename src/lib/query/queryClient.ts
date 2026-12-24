import axios from "axios";
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

import { handleApiError } from "@/lib/api/apiErrorHandler";

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= 1 || !axios.isAxiosError(error)) {
    return false;
  }

  return !error.response || error.response.status >= 500;
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: handleApiError,
  }),

  mutationCache: new MutationCache({
    onError: handleApiError,
  }),

  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: shouldRetry,
      refetchOnWindowFocus: false,
    },
  },
});
