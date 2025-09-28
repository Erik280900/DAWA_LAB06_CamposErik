import { Router } from "express";
import postController from "../controllers/postController.js";

const router = Router();

// Listar todos los posts
router.get("/", postController.getAll);

// Formulario para crear un nuevo post
router.get("/new", (req, res) => {
  res.render("new");
});

// Crear un nuevo post
router.post("/", postController.create);

// Formulario para editar un post existente
router.get("/:id/edit", postController.editForm);

// Actualizar un post
router.post("/:id", postController.update); // alternativamente usa PUT si manejas method-override

// Eliminar un post
router.post("/:id/delete", postController.delete);

export default router;
