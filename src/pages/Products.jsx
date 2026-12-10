
const products = [
    {
        id: 1,
        title: "Laptop",
        description: "A powerful laptop"
    },
    {
        id: 2,
        title: "Laptop",
        description: "A good laptop"
    },
    {
        id: 3,
        title: "Laptop",
        description: "A  laptop"
    }
];
function Products() {
    return (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
            <h1>
                Products
            </h1>
            
                {products.map((product) => (
                    <div key={product.id}>
                        <h1>{product.title}</h1>
                        <p>{ product.description}</p>
                    </div>
                ))
            }
            
      </main>
  
  )
}

export default Products