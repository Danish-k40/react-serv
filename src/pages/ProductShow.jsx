import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { useFlash } from '../components/Flash';

export default function ProductShow() {
    const { id } = useParams();
    const navigate = useNavigate();
    const flash = useFlash();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        api.getProduct(id).then(setProduct).catch((e) => setError(e.status === 404 ? 'Product not found.' : e.message));
    }, [id]);

    async function handleDelete() {
        if (!window.confirm(`Delete "${product.name}"?`)) return;
        await api.deleteProduct(id);
        flash('Product deleted successfully.');
        navigate('/products');
    }

    if (error) return <div className="card"><div className="alert alert-error">{error}</div><Link to="/products">&larr; Back to list</Link></div>;
    if (!product) return <div className="card"><p className="muted">Loading…</p></div>;

    const fmt = (d) => new Date(d).toLocaleString();

    return (
        <div className="card">
            <div className="row">
                <h1>{product.name}</h1>
                <div className="actions">
                    <Link to={`/products/${id}/edit`} className="btn">Edit</Link>
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                </div>
            </div>
            <dl>
                <dt>ID</dt><dd>{product.id}</dd>
                <dt>Description</dt><dd>{product.description || '—'}</dd>
                <dt>Price</dt><dd>${Number(product.price).toFixed(2)}</dd>
                <dt>Quantity</dt><dd>{product.quantity}</dd>
                <dt>Created</dt><dd>{fmt(product.created_at)}</dd>
                <dt>Updated</dt><dd>{fmt(product.updated_at)}</dd>
            </dl>
            <p style={{ marginTop: 20 }}><Link to="/products">&larr; Back to list</Link></p>
        </div>
    );
}
