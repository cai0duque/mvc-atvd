// src/Controller/Tag/TagController.ts
import { AbstractController } from "../AbstractController.js";
import Tag from "../../Model/Tag.js";
export default class TagController extends AbstractController {
    async execute() {
        const tags = await Tag.findAll();
        this.json({ tags });
    }
}
//# sourceMappingURL=TagController.js.map