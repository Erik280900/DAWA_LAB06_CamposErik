import postService from "../services/postService.js";

class PostController {
  // Lista todos los posts
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts }); // archivo plano: index.ejs
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Crear nuevo post
  async create(req, res) {
    try {
      const { userId } = req.body; // asumiendo que viene del formulario
      await postService.createPost(userId, req.body);
      res.redirect("/posts");
    } catch (error) {
      res.status(400).render("new", { error: error.message }); // new.ejs
    }
  }

  // Formulario para editar un post
  async editForm(req, res) {
    try {
      const { id } = req.params;
      const post = await postService.getPostById(id);
      if (!post) return res.status(404).send("Post no encontrado");
      res.render("edit", { post }); // edit.ejs
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Actualizar un post
  async update(req, res) {
    try {
      const { id } = req.params;
      await postService.updatePost(id, req.body);
      res.redirect("/posts");
    } catch (error) {
      res.status(400).render("edit", { error: error.message, post: req.body });
    }
  }

  // Eliminar un post
  async delete(req, res) {
    try {
      const { id } = req.params;
      await postService.deletePost(id);
      res.redirect("/posts");
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new PostController();
