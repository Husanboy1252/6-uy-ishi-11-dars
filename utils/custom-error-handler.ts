export default class CustomErrorHandler extends Error {
    public readonly status: number;
    public readonly errors: unknown[];

    constructor(status: number, message: string, errors: unknown[] = []) {
        super(message);
        this.status = status;
        this.errors = errors;
        
        // Prototype zanjirini tiklash (Custom Error'lar uchun muhim)
        Object.setPrototypeOf(this, CustomErrorHandler.prototype);
        
        // Stack trace'ni tozalash
        Error.captureStackTrace(this, this.constructor);
    }

    static UnAuthorized(message: string, errors: unknown[] = []) {
        return new CustomErrorHandler(401, message, errors);
    }

    static BadRequest(message: string, errors: unknown[] = []) {
        return new CustomErrorHandler(400, message, errors);
    }

    static NotFound(message: string, errors: unknown[] = []) {
        return new CustomErrorHandler(404, message, errors);
    }

    
    static Forbidden(message: string, errors: unknown[] = []) {
        return new CustomErrorHandler(403, message, errors);
    }

}
