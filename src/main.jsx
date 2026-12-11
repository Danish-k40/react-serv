import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import './index.css';
import ProductList from './pages/ProductList';
import ProductCreate from './pages/ProductCreate';
import ProductEdit from './pages/ProductEdit';
import ProductShow from './pages/ProductShow';
import { FlashProvider, Flash } from './components/Flash';

function App() {
    return (
        <BrowserRouter>
            <FlashProvider>
                <header>
                    <Link to="/products">Laravel + React — Product CRUD</Link>
                </header>
                <main>
                    <Flash />
                    <Routes>
                        <Route path="/" element={<Navigate to="/products" replace />} />
                        <Route path="/products" element={<ProductList />} />
                        <Route path="/products/create" element={<ProductCreate />} />
                        <Route path="/products/:id" element={<ProductShow />} />
                        <Route path="/products/:id/edit" element={<ProductEdit />} />
                        <Route path="*" element={<div className="card"><h1>Page not found</h1></div>} />
                    </Routes>
                </main>
            </FlashProvider>
        </BrowserRouter>
    );
}

createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
