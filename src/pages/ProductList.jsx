import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api';
import { useFlash } from '../components/Flash';

export default function ProductList() {
    const [params, setParams] = useSearchParams();
    const page = Number(params.get('page') || 1);
    const search = params.get('search') || '';

    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState(search);
    const [reload, setReload] = useState(0);
    const flash = useFlash();

    useEffect(() => {
        let cancelled = false;
        setError(null);
        api.listProducts({ page, search })
            .then((d) => !cancelled && setData(d))
            .catch((e) => !cancelled && setError(e.message));
        return () => { cancelled = true; };
    }, [page, search, reload]);

    function submitSearch(e) {
        e.preventDefault();
        setParams(query.trim() ? { search: query.trim() } : {});
    }

    function goTo(p) {
        setParams({ ...(search ? { search } : {}), page: p });
    }

    async function handleDelete(product) {
        if (!window.confirm(`Delete "${product.name}"?`)) return;
        try {
            await api.deleteProduct(product.id);
            flash('Product deleted successfully.');
            // Step back a page if we just deleted the last item on it.
            if (data.data.length === 1 && page > 1) goTo(page - 1);
            else setReload((n) => n + 1);
        } catch (e) {
            setError(e.message);
        }
    }

    return (
        <div className="card">
            <div className="row">
                <h1>Products</h1>
                <div className="actions">
                    <form onSubmit={submitSearch} className="actions">
                        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name…" />
                        <button className="btn" type="submit">Search</button>
                    </form>
                    <Link to="/products/create" className="btn btn-primary">+ New Product</Link>
                </div>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {!data && !error && <p className="muted">Loading…</p>}
            {data && data.data.length === 0 && <p className="muted">No products found.</p>}

            {data && data.data.length > 0 && (
                <>
                    <table>
                        <thead>
                            <tr><th>#</th><th>Name</th><th>Price</th><th>Qty</th><th>Created</th><th></th></tr>
                        </thead>
                        <tbody>
                            {data.data.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td><Link to={`/products/${p.id}`}>{p.name}</Link></td>
                                    <td>${Number(p.price).toFixed(2)}</td>
                                    <td>{p.quantity}</td>
                                    <td className="muted">{new Date(p.created_at).toLocaleDateString()}</td>
                                    <td className="actions">
                                        <Link to={`/products/${p.id}/edit`} className="btn btn-sm">Edit</Link>
                                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="pager">
                        <button className="btn btn-sm" disabled={page <= 1} onClick={() => goTo(page - 1)}>&larr; Prev</button>
                        <span className="muted">Page {data.current_page} of {data.last_page} · {data.total} total</span>
                        <button className="btn btn-sm" disabled={page >= data.last_page} onClick={() => goTo(page + 1)}>Next &rarr;</button>
                    </div>
                </>
            )}
        </div>
    );
}
