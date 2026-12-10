import {Link} from 'react-router-dom'
function Home() {
    return (
      <>
      <main className="mx-auto flex w-full max-w-6x1 flex-1 flex-col justify-center px-4 py-16">
          <p className="text-sm font-medium text-blue-100">My shop</p>
          <h1 className="mt-3 max-w-2x1 text-4xl font-bold">
              This is my shop ecommerce
          </h1>
          <Link to="/Products" className="mt-8 inline-flex w-fit rounded-lg bg-slate-900 px-5 py-2 text-white hover:text-slate-600">
              Shop Now
          </Link>
      </main> </> )
}

export default Home