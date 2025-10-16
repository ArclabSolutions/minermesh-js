export class OrgsAPI {
    http;
    constructor(http) {
        this.http = http;
    }
    create(params) {
        return this.http.request("/orgs", {
            method: "POST",
            body: JSON.stringify(params),
        });
    }
}
