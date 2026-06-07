import { BookOpen } from "lucide-react";
import "./Style/style.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <div className="logo-icon">
          <BookOpen color="white" size={20} />
        </div>
        <span>EduBlog</span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#hero" className="nav-link">
            Home
          </a>
        </li>
        <li>
          <a href="#categories" className="nav-link">
            Categories
          </a>
        </li>
        <li>
          <a href="#articles" className="nav-link">
            Articles
          </a>
        </li>
        <li>
          <a href="#" className="nav-link">
            Resources
          </a>
        </li>
      </ul>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
}