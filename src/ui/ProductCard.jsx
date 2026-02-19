import { LuShoppingBasket } from "react-icons/lu"

const ProductCard = ({ product }) => {
    return (
        <div className="card bg-base-300 shadow-sm">
            <figure className="bg-white p-10">
                <img
                    className="aspect-square object-contain"
                    src={product.image}
                    alt={product.title} />
            </figure>
            <div className="card-body">
                <p className="badge badge-info">${product.price}</p>
                <h2 className="card-title line-clamp-1">{product.title}</h2>
                <div className="card-actions">
                    <button className="btn btn-success"><LuShoppingBasket className="size-4" /> Buy Now</button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard