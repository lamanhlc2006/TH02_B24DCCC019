import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { WeatherResponse } from "../types";
import "../styles/assignments.css";

export default function WeatherPage() {
    const [city, setCity] = useState("");
    const [temp, setTemp] = useState<string | null>(null);
    const [desc, setDesc] = useState<string | null>(null);

    const getWeather = async () => {
        if (!city) return;
        try {
            const res = await axios.get<WeatherResponse>(`https://wttr.in/${city}?format=j1`);
            const data = res.data.current_condition[0];

            setTemp(data.temp_C);
            setDesc(data.weatherDesc[0].value);
        } catch (err) {
            console.error(err);
            setTemp(null);
            setDesc("Không thể lấy dữ liệu");
        }
    };

    return (
        <div className="assignments-card">
            <div style={{ marginBottom: '16px' }}>
                <Link to="/" className="assignments-link">← Về trang chủ</Link>
            </div>
            <h2 className="assignments-title">Bài 1: Ứng dụng thời tiết</h2>
            <div className="assignments-row">
                <input
                    className="assignments-input"
                    placeholder="Nhập thành phố"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button className="assignments-btn" onClick={getWeather}>
                    Xem
                </button>
            </div>

            {temp && (
                <div className="assignments-result">
                    <p>Nhiệt độ: {temp} °C</p>
                    <p>Tình trạng: {desc}</p>
                </div>
            )}
        </div>
    );
}
