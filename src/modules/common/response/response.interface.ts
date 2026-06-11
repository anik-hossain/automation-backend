export interface ApiSuccessResponse<T = any> {
    success: true;
    message: string;
    data: T | null;
}

export interface ApiErrorResponse {
    success: false;
    message: string;
}

export type ApiResponse<T = any> =
    | ApiSuccessResponse<T>
    | ApiErrorResponse;