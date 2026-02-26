import { useGetRefreshStatusQuery } from "@/store/features/refreshStatus/refreshStatusApi";

export function useRefreshStatus() {
  const { data, isLoading, isError, error, refetch } =
    useGetRefreshStatusQuery();

  return {
    data,
    isLoading,
    isError,
    error: error
      ? { message: (error as { error?: string }).error || "An error occurred" }
      : null,
    refetch,
  };
}
