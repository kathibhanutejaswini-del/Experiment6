import ProductCard from './ProductCard'

export default function ProductList({products}) {
  return (
    <div>
      <div>ProductList</div>
      <div style={{display:'flex', flexWrap:'wrap'}}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}