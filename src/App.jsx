import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout1 from "./components/layouts/root1/Rootlayout1";
import HomeIndex from "./pages/home/HomeIndex";
import BlogIndex from "./pages/blog/BlogIndex";
import ProductsIndex from "./pages/Products/ProductsIndex";
import ProductDtlsIndex from "./pages/productdtls/ProductDtlsIndex";
import CartsIndex from "./pages/carts/CartsIndex";
import CheckoutIndex from "./pages/checkout/CheckoutIndex";
import RegisterIndex from "./pages/register/RegisterIndex";
import AccountIndex from "./pages/account/AccountIndex";
import BlogDtlsIndex from "./pages/blogdetails/BlogDtlsIndex";
import ContactIndex from "./pages/contact/ContactIndex";

function App() {
const routerValue = createBrowserRouter(
createRoutesFromElements(
  <>
  <Route element={<Rootlayout1/>}>
    <Route path="/register" element={<RegisterIndex/>}></Route>
    <Route path="/account" element={<AccountIndex/>}></Route>
    <Route path="/contact" element={<ContactIndex/>}></Route>
    <Route path="/" element={<HomeIndex/>}></Route>
    <Route path="/blog" element={<BlogIndex/>}></Route>
    <Route path="/blog/:id" element={<BlogDtlsIndex/>}></Route>
    <Route path="/product" element={<ProductsIndex/>}></Route>
    <Route path="/product/:id" element={<ProductDtlsIndex/>}></Route>
    <Route path="/cart" element={<CartsIndex/>}></Route>
    <Route path="/cart/checkout" element={<CheckoutIndex/>}></Route>
  </Route>
  </>
));
  return <RouterProvider router={routerValue} />;
}

export default App
