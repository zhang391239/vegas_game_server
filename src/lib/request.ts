export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export class ApiError extends Error {
    status: number;
    data?: any;

    constructor(message: string, status: number, data?: any) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

async function request<T>(
    url: string,
    method: HttpMethod,
    body?: any,
    options?: RequestInit
): Promise<T> {
    const res = await fetch(url, {
        method,
        headers: {
            "Content-Type": "application/json",
        },
        body: body ? JSON.stringify(body) : undefined,
        credentials: 'include', // ⭐ 关键，保证浏览器接收 HttpOnly Cookie
        ...options,
    });

    let json: any = null;

    try {
        json = await res.json();
    } catch {
        // 非 JSON 返回（比如 204）
    }

    // 1️⃣ HTTP 层错误
    if (!res.ok) {
        throw new ApiError(
            json?.message || res.statusText,
            res.status,
            json
        );
    }

    // 2️⃣ 业务层错误（可选）
    if (json?.success === false) {
        throw new ApiError(
            json?.message || "Request failed",
            res.status,
            json
        );
    }

    return json as T;
}


export const http = {
    get<T>(url: string, options?: RequestInit) {
        return request<T>(url, "GET", undefined, options);
    },

    post<T>(url: string, body?: any, options?: RequestInit) {
        return request<T>(url, "POST", body, options);
    },

    put<T>(url: string, body?: any, options?: RequestInit) {
        return request<T>(url, "PUT", body, options);
    },

    delete<T>(url: string, options?: RequestInit) {
        return request<T>(url, "DELETE", undefined, options);
    },
};
