import { Link } from "react-router-dom";
import "../styles/assignments.css";

export default function AssignmentsPage() {
    return (
        <div className="assignments-card">
            <h2 className="assignments-title">Danh sách bài tập</h2>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Link to="/weather" className="assignments-link">Bài 1 - Ứng dụng thời tiết</Link>
                <Link to="/students" className="assignments-link">Bài 2 - Danh sách sinh viên</Link>
                <Link to="/news" className="assignments-link">Bài 3 - Ứng dụng xem tin tức</Link>
            </nav>
        </div>
    );
}
