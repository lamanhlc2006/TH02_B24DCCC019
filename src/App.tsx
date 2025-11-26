import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import { Header } from './components/Header';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';

import WeatherApp from './components/WeatherApp';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import NewsApp from './components/NewsApp';

import './styles/assignments.css';

function AssignmentsHome() {
  return (
    <div className="assignments-card">
      <h2 className="assignments-title">Assignments</h2>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link to="/assignments/weather" className="assignments-link">Bài 1 - Thời tiết</Link>
        <Link to="/assignments/students" className="assignments-link">Bài 2 - Sinh viên</Link>
        <Link to="/assignments/news" className="assignments-link">Bài 3 - Tin tức</Link>
      </nav>
    </div>
  );
}

export function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Header />
        <main className="max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/add" element={<AddProductPage />} />
            <Route path="/edit/:id" element={<EditProductPage />} />

            {/* Assignment routes */}
            <Route path="/assignments" element={<AssignmentsHome />} />
            <Route path="/assignments/weather" element={<WeatherApp />} />
            <Route path="/assignments/students" element={<StudentList />} />
            <Route path="/assignments/students/:id" element={<StudentDetail />} />
            <Route path="/assignments/news" element={<NewsApp />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;
