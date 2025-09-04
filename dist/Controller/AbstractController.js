// src/Controller/AbstractController.ts
import {} from "express";
export class AbstractController {
    constructor(req, res) {
        this.req = req;
        this.res = res;
    }
    /** Junta params + query + body (útil em CRUDs simples) */
    getParams() {
        return { ...this.req.params, ...this.req.query, ...this.req.body };
    }
    /** Método HTTP atual */
    getMethod() {
        return this.req.method;
    }
    // Helpers opcionais
    render(view, data) {
        this.res.render(view, data);
    }
    json(data, status = 200) {
        this.res.status(status).json(data);
    }
    redirect(url, status = 302) {
        this.res.redirect(status, url);
    }
}
//# sourceMappingURL=AbstractController.js.map