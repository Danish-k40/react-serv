import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import ProductForm from '../components/ProductForm';
import { useFlash } from '../components/Flash';

export default function ProductCreate() {
    const navigate = useNavigate();
    const flash = useFlash();

    async function create(values) {
        const product = await api.createProduct(values);
        flash('Product created successfully.');
        navigate(`/products/${product.id}`);
    }

    return (
        <div className="card">
            <div className="row"><h1>New Product</h1></div>
            <ProductForm submitLabel="Create" onSubmit={create} />
        </div>
    );
}
