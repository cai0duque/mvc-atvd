import { AbstractController } from "../AbstractController.js";
import Category from "../../Model/Category.js";
export default class CreateController extends AbstractController {
    async execute() {
        if (this.getMethod() === "POST") {
            const { nome, slug } = this.getParams();
            if (!nome || !slug) {
                this.res.status(400).send("nome e slug são obrigatórios");
                return;
            }
            const cat = await Category.create({ nome, slug });
            this.json(cat, 201);
            return;
        }
        this.json({ message: "Envie POST com { nome, slug }" });
    }
}
//# sourceMappingURL=CreateController.js.map