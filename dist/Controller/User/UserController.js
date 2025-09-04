import { AbstractController } from "../AbstractController.js";
import User from "../../Model/User.js";
export default class UserController extends AbstractController {
    async execute() {
        const users = await User.findAll();
        this.render("user.twig", { users: users ?? [] });
    }
}
//# sourceMappingURL=UserController.js.map