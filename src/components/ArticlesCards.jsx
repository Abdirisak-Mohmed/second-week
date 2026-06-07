import { useState } from "react";
import { User, Clock, Heart } from "lucide-react";

function ArticleCard({ article }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="article-card">
      <div className="article-card-header">
        <span className="article-tag">{article.category}</span>
        <span className="article-date">{article.date}</span>
      </div>
      <h2 className="article-title">{article.title}</h2>
      <p className="article-desc">{article.desc}</p>
      <div className="article-card-footer">
        <span className="meta-item">
          <User size={16} className="meta-icon" />
          {article.author}
        </span>
        <span className="meta-item">
          <Clock size={16} className="meta-icon" />
          {article.readTime}
        </span>
        <span className="meta-likes">
          <button
            type="button"
            className={`heart-icon-btn ${liked ? "liked" : ""}`}
            onClick={() => setLiked(!liked)}
          >
            <Heart
              size={16}
              fill={liked ? "currentColor" : "none"}
            />
          </button>
          {article.likes}
        </span>
      </div>
    </div>
  );
}

export default ArticleCard;