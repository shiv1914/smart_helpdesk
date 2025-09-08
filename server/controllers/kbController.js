import Article from "../models/Article.js";

export async function searchKB(req, res) {
  const { query } = req.query;
  const regex = new RegExp(query, "i");
  const results = await Article.find({
    $or: [{ title: regex }, { body: regex }, { tags: regex }],
    status: "published"
  });
  res.json(results);
}

export async function createArticle(req, res) {
  const article = await Article.create(req.body);
  res.status(201).json(article);
}

export async function updateArticle(req, res) {
  const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(article);
}

export async function deleteArticle(req, res) {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
}
