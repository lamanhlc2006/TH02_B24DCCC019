import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/assignments.css";

interface Student {
  id: number;
  name: string;
  email: string;
}

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios
      .get<Student[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err: any) => console.error(err));
  }, []);

  return (
    <div className="assignments-card">
      <h2 className="assignments-title">Bài 2: Danh sách sinh viên</h2>
      <div className="assignments-list">
        {students.map((s) => (
          <Link key={s.id} to={`/students/${s.id}`} className="assignments-item">
            {s.name} — {s.email}
          </Link>
        ))}
      </div>
    </div>
  );
}
