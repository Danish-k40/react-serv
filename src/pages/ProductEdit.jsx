import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import ProductForm from '../components/ProductForm';
import { useFlash } from '../components/Flash';

export default function ProductEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const flash = useFlash();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        api.getProduct(id).then(setProduct).catch((e) => setError(e.status === 404 ? 'Product not found.' : e.message));
    }, [id]);

    async function update(values) {
        await api.updateProduct(id, values);
        flash('Product updated successfully.');
        navigate(`/products/${id}`);
    }

    if (error) return <div className="card"><div className="alert alert-error">{error}</div></div>;
    if (!product) return <div className="card"><p className="muted">Loading…</p></div>;

    return (
        <div className="card">
            <div className="row"><h1>Edit: {product.name}</h1></div>
            <ProductForm initial={product} submitLabel="Update" onSubmit={update} />
        </div>
    );
}
