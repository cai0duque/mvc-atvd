import { type Request, type Response } from "express";
export declare abstract class AbstractController {
    protected req: Request;
    protected res: Response;
    constructor(req: Request, res: Response);
    /** Lógica principal do controlador */
    abstract execute(): Promise<void> | void;
    /** Junta params + query + body (útil em CRUDs simples) */
    getParams(): Record<string, any>;
    /** Método HTTP atual */
    getMethod(): string;
    protected render(view: string, data?: Record<string, unknown>): void;
    protected json(data: any, status?: number): void;
    protected redirect(url: string, status?: number): void;
}
//# sourceMappingURL=AbstractController.d.ts.map