import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout1 from "./components/layouts/root1/Rootlayout1";
import HomeIndex from "./pages/home/HomeIndex";
import BlogIndex from "./pages/blog/BlogIndex";
import ProductsIndex from "./pages/Products/ProductsIndex";
import ProductDtlsIndex from "./pages/productdtls/ProductDtlsIndex";

function App() {
const routerValue = createBrowserRouter(
createRoutesFromElements(
  <>
  <Route element={<Rootlayout1/>}>
    <Route path="/" element={<HomeIndex/>}></Route>
    <Route path="/blog" element={<BlogIndex/>}></Route>
    <Route path="/product" element={<ProductsIndex/>}></Route>
    <Route path="/product/:id" element={<ProductDtlsIndex/>}></Route>
  </Route>
  </>
));
  return <RouterProvider router={routerValue} />;
}

export default App
