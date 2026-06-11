export class ResponseHelper {
    static success<T>(message: string, data: T | null = null) {
        return {
            success: true,
            message,
            data,
        };
    }

    static error(message: string) {
        return {
            success: false,
            message,
        };
    }
}
