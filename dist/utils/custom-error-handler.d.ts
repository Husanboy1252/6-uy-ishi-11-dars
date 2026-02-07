export default class CustomErrorHandler extends Error {
    readonly status: number;
    readonly errors: unknown[];
    constructor(status: number, message: string, errors?: unknown[]);
    static UnAuthorized(message: string, errors?: unknown[]): CustomErrorHandler;
    static BadRequest(message: string, errors?: unknown[]): CustomErrorHandler;
    static NotFound(message: string, errors?: unknown[]): CustomErrorHandler;
    static Forbidden(message: string, errors?: unknown[]): CustomErrorHandler;
}
//# sourceMappingURL=custom-error-handler.d.ts.map