// server/services/kbService.js
import Article from "../models/Article.js";

class KBService {
  /**
   * Create a new article
   */
  async createArticle({ title, body, tags = [], status = "draft" }) {
    const article = new Article({ title, body, tags, status });
    return await article.save();
  }

  /**
   * Update an article
   */
  async updateArticle(id, updates) {
    return await Article.findByIdAndUpdate(id, updates, { new: true });
  }

  /**
   * Delete an article
   */
  async deleteArticle(id) {
    return await Article.findByIdAndDelete(id);
  }

  /**
   * Get all published articles
   */
  async getPublishedArticles() {
    return await Article.find({ status: "published" }).sort({ createdAt: -1 });
  }

  /**
   * Get single article by ID
   */
  async getArticleById(id) {
    return await Article.findById(id);
  }

  /**
   * Search articles by keyword
   */
  async searchArticles(query) {
    return await Article.find({
      $or: [
        { title: { $regex: query, $options: "i" } },
        { body: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } }
      ],
      status: "published"
    });
  }
}

export default new KBService();
