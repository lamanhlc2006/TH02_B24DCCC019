import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AssignmentsPage from './pages/AssignmentsPage';
import WeatherPage from './pages/WeatherPage';
import StudentsPage from './pages/StudentsPage';
import StudentDetailPage from './pages/StudentDetailPage';
import NewsPage from './pages/NewsPage';

import './styles/assignments.css';

export function App() {
  return (
    <BrowserRouter>
      <main className="max-w-6xl mx-auto" style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<AssignmentsPage />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentDetailPage />} />
          <Route path="/news" element={<NewsPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
