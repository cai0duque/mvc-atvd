// src/main.ts
import express, { type Request, type Response, Router } from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createRequire } from "module";
const require = createRequire(import.meta.url);

import Database from "./Model/Database.js";

// Controllers
import IndexController from "./Controller/IndexController.js";
import PostsController from "./Controller/PostsController.js";
import PostController from "./Controller/PostController.js";
import UserController from "./Controller/UserController.js";
import PostCreateController from "./Controller/Post/CreateController.js";
import CategoryController from "./Controller/Category/CategoryController.js";
import CategoryCreateController from "./Controller/Category/CreateController.js";
import TagController from "./Controller/Tag/TagController.js";
import TagCreateController from "./Controller/Tag/CreateController.js";

// Boot
await Database.connect();

const app = express();

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Twig (ESM)
app.engine("twig", require("twig").__express);
app.set("view engine", "twig");
// (opcional)
app.set("twig options", { allow_async: true, strict_variables: false });

// __dirname correto em ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Views: usa dist/View se existir; senão, cai para src/View
const viewsInDist = path.join(__dirname, "View");
const projectRoot = path.resolve(__dirname, "..");
const viewsInSrc  = path.join(projectRoot, "src", "View");
app.set("views", fs.existsSync(viewsInDist) ? viewsInDist : viewsInSrc);

// Static (se existir /public na raiz)
app.use("/public", express.static(path.join(projectRoot, "public")));

// ROTAS
const routes = Router();

// Home
routes.get("/", (req: Request, res: Response) => new IndexController(req, res).execute());

// Posts
routes.get("/posts", (req, res) => new PostsController(req, res).execute());
routes.get("/post/:id", (req, res) => new PostController(req, res).execute());
routes.get("/post/create", (req, res) => new PostCreateController(req, res).execute());
routes.post("/post/create", (req, res) => new PostCreateController(req, res).execute());

// Users (lista)
routes.get("/user", (req, res) => new UserController(req, res).execute());

// Category
routes.get("/category", (req, res) => new CategoryController(req, res).execute());
routes.get("/category/:id", (req, res) => new CategoryController(req, res).execute());
routes.get("/category/slug/:slug", (req, res) => new CategoryController(req, res).execute());
routes.post("/category/create", (req, res) => new CategoryCreateController(req, res).execute());

// Tag
routes.get("/tag", (req, res) => new TagController(req, res).execute());
routes.post("/tag/create", (req, res) => new TagCreateController(req, res).execute());

app.use(routes);

// UP
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}`));
