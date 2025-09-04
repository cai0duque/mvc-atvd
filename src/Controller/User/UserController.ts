import { AbstractController } from "../AbstractController.js";
import User from "../../Model/User.js";

export default class UserController extends AbstractController {
  public async execute(): Promise<void> {
    const users = await User.findAll();
    this.render("user.twig", { users: users ?? [] });
  }
}
