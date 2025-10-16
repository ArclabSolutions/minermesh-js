export class AuthAPI {
    http;
    constructor(http) {
        this.http = http;
    }
    signIn(params) {
        return this.http.request("/auth/signin", {
            method: "POST",
            body: JSON.stringify(params),
        });
    }
    async verify(params) {
        const res = await this.http.request("/auth/verify", {
            method: "POST",
            body: JSON.stringify(params),
        });
        if (res.data?.token) {
            this.http.setAuth(res.data.token); // persist token in client
        }
        return res;
    }
}
