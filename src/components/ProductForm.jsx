import { useState } from 'react';
import { Link } from 'react-router-dom';

const empty = { name: '', description: '', price: '', quantity: 0 };

export default function ProductForm({ initial = empty, submitLabel, onSubmit }) {
    const [values, setValues] = useState({ ...empty, ...initial, description: initial.description ?? '' });
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const set = (field) => (e) => setValues({ ...values, [field]: e.target.value });

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setError(null);
        try {
            await onSubmit(values);
        } catch (err) {
            if (err.status === 422) setErrors(err.errors);
            else setError(err.message);
            setSaving(false);
        }
    }

    const fieldError = (f) => errors[f] && <div className="error">{errors[f][0]}</div>;

    return (
        <form onSubmit={handleSubmit} noValidate>
            {error && <div className="alert alert-error">{error}</div>}
            <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" value={values.name} onChange={set('name')} />
                {fieldError('name')}
            </div>
            <div className="field">
                <label htmlFor="description">Description</label>
                <textarea id="description" rows="4" value={values.description} onChange={set('description')} />
                {fieldError('description')}
            </div>
            <div className="field">
                <label htmlFor="price">Price</label>
                <input id="price" type="number" step="0.01" min="0" value={values.price} onChange={set('price')} />
                {fieldError('price')}
            </div>
            <div className="field">
                <label htmlFor="quantity">Quantity</label>
                <input id="quantity" type="number" min="0" value={values.quantity} onChange={set('quantity')} />
                {fieldError('quantity')}
            </div>
            <div className="actions">
                <button className="btn btn-primary" type="submit" disabled={saving}>
                    {saving ? 'Saving…' : submitLabel}
                </button>
                <Link to="/products" className="btn">Cancel</Link>
            </div>
        </form>
    );
}
