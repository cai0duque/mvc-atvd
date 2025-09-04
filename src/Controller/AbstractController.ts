// src/Controller/AbstractController.ts
import { type Request, type Response } from "express";

export abstract class AbstractController {
  protected req: Request;
  protected res: Response;

  constructor(req: Request, res: Response) {
    this.req = req;
    this.res = res;
  }

  /** Lógica principal do controlador */
  public abstract execute(): Promise<void> | void;

  /** Junta params + query + body (útil em CRUDs simples) */
  public getParams(): Record<string, any> {
    return { ...this.req.params, ...this.req.query, ...this.req.body };
  }

  /** Método HTTP atual */
  public getMethod(): string {
    return this.req.method;
  }

  // Helpers opcionais
  protected render(view: string, data?: Record<string, unknown>): void {
    this.res.render(view, data);
  }
  protected json(data: any, status = 200): void {
    this.res.status(status).json(data);
  }
  protected redirect(url: string, status = 302): void {
    this.res.redirect(status, url);
  }
}
