// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ProtectedRoute from './routes/ProtectedRoute';

// صفحات Placeholder را ایجاد کنید (مانند: export default function LoginPage() { return <div>صفحه ورود</div>; })
import LoginPage from './pages/LoginPage'; 
import RegisterPage from './pages/RegisterPage'; 
import ProductListPage from './pages/ProductListPage'; 
import ProfilePage from './pages/ProfilePage';
import AddEditProductPage from './pages/AddEditProductPage'; 


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<ProductListPage />} /> 
          
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/products/add" element={<AddEditProductPage />} />
          <Route path="/products/edit/:id" element={<AddEditProductPage />} />
          <Route path="/profile" element={<ProfilePage />} />


        </Route>

        <Route path="*" element={
            <div className="flex items-center justify-center h-screen text-2xl font-bold">404 </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;