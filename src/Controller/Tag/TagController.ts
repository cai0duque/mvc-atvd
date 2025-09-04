// src/Controller/Tag/TagController.ts
import { AbstractController } from "../AbstractController.js";
import Tag from "../../Model/Tag.js";

export default class TagController extends AbstractController {
  public async execute(): Promise<void> {
    const tags = await Tag.findAll();
    this.json({ tags });
  }
}
