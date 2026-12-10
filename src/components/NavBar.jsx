
import {Link , NavLink} from "react-router-dom"
function NavBar() {
    const link = [
        { label: "Home", to: "/" },
        { label: "Products", to: "/products" },
        { label: "Home", to: "/" },
        { label: "Cart", to:"/cart"},
        { label: "Login", to: "/login" },
                { label: "Register", to: "/register" },

                        


    ]
  return (
      <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto fkex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row">
              <Link to="/" className="text-xl font-bold  text-slate-900 tracking-tight">My shop</Link>
              <ul className="flex flex-wrap gap-x-5  gap-y-2 tex-sm font-medium">
                  {
                      link.map((link) => (
                          <li key={link.to}>
                              <NavLink key = {link.to} end>
                                  {link.label}
                              </NavLink>
                              </li>
                      ))
                  }
              </ul>
          </nav>
    </header>
  )
}

export default NavBar