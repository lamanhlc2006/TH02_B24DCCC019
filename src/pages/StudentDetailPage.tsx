import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Student } from "../types";
import "../styles/assignments.css";

export default function StudentDetailPage() {
    const { id } = useParams();
    const [s, setS] = useState<Student | null>(null);

    useEffect(() => {
        if (!id) return;
        axios
            .get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => setS(res.data))
            .catch((err: any) => console.error(err));
    }, [id]);

    if (!s) return <p>Loading...</p>;

    return (
        <div className="assignments-card">
            <div style={{ marginBottom: '16px' }}>
                <Link to="/" className="assignments-link">← Về trang chủ</Link>
                {" | "}
                <Link to="/students" className="assignments-link">← Danh sách sinh viên</Link>
            </div>
            <h3 className="assignments-title">Chi tiết sinh viên</h3>
            <p>Họ tên: {s.name}</p>
            <p>Email: {s.email}</p>
            <p>Phone: {s.phone}</p>
            <p>Website: {s.website}</p>
        </div>
    );
}
