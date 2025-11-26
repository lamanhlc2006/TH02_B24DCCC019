import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/assignments.css";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

export default function StudentDetail() {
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
      <h3 className="assignments-title">Chi tiết sinh viên</h3>
      <p>Họ tên: {s.name}</p>
      <p>Email: {s.email}</p>
      <p>Phone: {s.phone}</p>
      <p>Website: {s.website}</p>
    </div>
  );
}
