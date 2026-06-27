export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
  error: unknown;
}

export const response = {
  success: <T>(message: string, data: T | null = null): ApiResponse<T> => ({
    success: true,
    message,
    data,
    error: null,
  }),
  error: (message: string, error: unknown = null): ApiResponse<null> => ({
    success: false,
    message,
    data: null,
    error,
  }),
};
