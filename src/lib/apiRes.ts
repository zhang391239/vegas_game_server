export class ApiResponse {

    static success<T>(data: T | null) {
        return {
            data: data,
            code: 0,
            message: 'Success',
            ok: true
        }
    }

    static fail(code: number, message: string) {
        return {
            code: code,
            message: message,
            ok: false
        }
    }

}


