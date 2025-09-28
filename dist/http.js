export class HttpClient {
    baseUrl;
    headers = {};
    cookies = "";
    constructor(baseUrl, apiKey) {
        this.baseUrl = baseUrl;
        if (apiKey) {
            this.headers["Authorization"] = `Bearer ${apiKey}`;
        }
        this.headers["Content-Type"] = "application/json";
    }
    setAuth(token) {
        this.headers["Authorization"] = `Bearer ${token}`;
    }
    async request(path, options = {}) {
        const res = await fetch(`${this.baseUrl}${path}`, {
            ...options,
            headers: {
                ...this.headers,
                ...options.headers,
            },
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) {
            return { error: json.error || res.statusText };
        }
        return { data: json };
    }
}
