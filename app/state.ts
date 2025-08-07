import { Article } from "./data";

export const savedArticles: Article[] = [];

export const addSavedArticle = (article: Article) => {
    if (!savedArticles.find(a => a.id === article.id)) {
        savedArticles.push(article);
    }
};
