// src/Controller/IndexController.ts
import { AbstractController } from "./AbstractController.js";

export default class IndexController extends AbstractController {
  public execute(): void {
    this.render("index.twig", {
      titulo: "Meu Blog",
      conteudo: "Seja bem-vindo! Explore os posts recentes.",
    });
  }
}
