import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Article, NewsResponse } from "../types";
import "../styles/assignments.css";

export default function NewsPage() {
    const [news, setNews] = useState<Article[]>([]);

    useEffect(() => {
        axios
            .get<NewsResponse>("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
            .then((res) => setNews(res.data.results))
            .catch((err: any) => console.error(err));
    }, []);

    return (
        <div className="assignments-card">
            <div style={{ marginBottom: '16px' }}>
                <Link to="/" className="assignments-link">← Về trang chủ</Link>
            </div>
            <h2 className="assignments-title">Bài 3: Tin tức</h2>
            <div className="assignments-grid">
                {news.map((n) => (
                    <div key={n.id} className="assignments-article">
                        {n.image_url && (
                            <img src={n.image_url} className="assignments-image" alt={n.title} />
                        )}
                        <h3 className="assignments-article-title">{n.title}</h3>
                        <p className="assignments-article-summary">{n.summary}</p>
                        <a href={n.url} target="_blank" rel="noreferrer" className="assignments-link">
                            Xem chi tiết
                        </a>
                        <p className="assignments-meta">Ngày đăng: {n.published_at}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
