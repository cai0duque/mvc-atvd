import { type Request, type Response } from "express";
export default class CreateController {
    private request;
    private response;
    constructor(req: Request, res: Response);
    execute(): Promise<void>;
    private showForm;
    private processForm;
}
//# sourceMappingURL=CreateController.d.ts.map