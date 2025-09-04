// src/Controller/Post/CreateController.ts
import { AbstractController } from "../AbstractController.js";
import Post from "../../Model/Post.js";
import User from "../../Model/User.js";
export default class CreateController extends AbstractController {
    async execute() {
        if (this.getMethod() === "POST") {
            await this.processForm();
            return;
        }
        const users = await User.findAll();
        this.render("post/form.twig", { users, post: {} });
    }
    async processForm() {
        const { titulo, conteudo, userId } = this.getParams();
        if (!titulo || !conteudo || !userId) {
            const users = await User.findAll();
            this.render("post/form.twig", {
                users,
                post: { titulo, conteudo, userId },
                error: "Preencha todos os campos.",
            });
            return;
        }
        try {
            await Post.create({ titulo, conteudo, userId: Number(userId) });
            this.redirect("/posts");
        }
        catch (e) {
            const users = await User.findAll();
            this.render("post/form.twig", {
                users,
                post: { titulo, conteudo, userId },
                error: e?.message ?? "Erro ao salvar post",
            });
        }
    }
}
//# sourceMappingURL=CreateController.js.map