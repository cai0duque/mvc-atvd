import { type Request, type Response } from "express";
export default class UserController {
    private request;
    private response;
    constructor(req: Request, res: Response);
    execute(): Promise<void>;
}
//# sourceMappingURL=UserController.d.ts.map