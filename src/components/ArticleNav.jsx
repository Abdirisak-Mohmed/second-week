import { useMemo, useState } from "react";
import Header from "./Header";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ArticleList from "./ArticleList";
import articles from "../data/articles";
import"../styles/ArticlesStyle";


export default function ArticleNav() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All Articles");
    const [showCategories, setShowCategories] = useState(true);

    const categories = [
        "All Articles",
        ...Array.from(new Set(articles.map((article) => article.category))),
    ];

    const filteredArticles = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return articles.filter((article) => {
            const matchesSearch =
                normalizedSearch.length === 0 ||
                article.title.toLowerCase().includes(normalizedSearch) ||
                article.description.toLowerCase().includes(normalizedSearch) ||
                article.author.toLowerCase().includes(normalizedSearch);

            const matchesCategory =
                activeCategory === "All Articles" ||
                article.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [search, activeCategory]);

    return (
        <div className="container" id="articles">
            <Header />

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

            <ArticleList articles={filteredArticles} />

            {filteredArticles.length === 0 && (
                <p className="no-results">No articles match your search.</p>
            )}
        </div>
    );
}