import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ArticleList from "./components/ArticleList";
import Footer from "./components/Footer";
import { articles } from "./components/data/articlesData";

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [showCategories, setShowCategories] = useState(true);

  const categories = [
    "All Articles",
    ...Array.from(new Set(articles.map((article) => article.category))),
  ];

  // Filter articles - using useState instead of useMemo
  const filteredArticles = articles.filter((article) => {
    const normalizedSearch = search.trim().toLowerCase();
    const matchesSearch =
      normalizedSearch.length === 0 ||
      article.title.toLowerCase().includes(normalizedSearch) ||
      article.desc.toLowerCase().includes(normalizedSearch) ||
      article.author.toLowerCase().includes(normalizedSearch);

    const matchesCategory =
      activeCategory === "All Articles" || article.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Navbar />

      {/* Header with Search */}
      <header className="header-section">
        <div className="header-content">
          <h1>Explore Our Articles</h1>
          <p className="subtitle">Expert insights and community stories.</p>
          
          <SearchBar
            search={search}
            setSearch={setSearch}
            onToggleFilter={() => setShowCategories((value) => !value)}
            isFilterVisible={showCategories}
          />

          {showCategories && (
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              setActiveCategory={setActiveCategory}
            />
          )}
        </div>
      </header>

      {/* Articles Section */}
      <div className="articles-section" id="articles">
        <ArticleList articles={filteredArticles} />

        {filteredArticles.length === 0 && (
          <p className="no-results">No articles match your search.</p>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;