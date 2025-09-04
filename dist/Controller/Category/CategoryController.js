import { AbstractController } from "../AbstractController.js";
import Category from "../../Model/Category.js";
import Database from "../../Model/Database.js";
export default class CategoryController extends AbstractController {
    async execute() {
        const { id, slug } = this.getParams();
        // Lista de categorias
        if (!id && !slug) {
            const categories = await Category.findAll();
            this.json({ categories });
            return;
        }
        // Uma categoria (por id ou slug)
        const cat = id
            ? await Category.findById(Number(id))
            : await Category.findBySlug(String(slug));
        if (!cat) {
            this.res.status(404).send("Categoria não encontrada");
            return;
        }
        // 🔧 Prisma não aceita `undefined`. Afirmamos que existe id.
        const posts = await Database.get().post.findMany({
            where: { categoryId: cat.id },
            orderBy: { createdAt: "desc" },
        });
        this.json({ category: cat, posts });
    }
}
//# sourceMappingURL=CategoryController.js.map