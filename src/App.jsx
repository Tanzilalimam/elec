import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout1 from "./components/layouts/root1/Rootlayout1";
import Home1Index from "./pages/home1/Home1Index";
import Home2Index from "./pages/home2/Home2Index";
import BlogIndex from "./pages/blog/BlogIndex";

function App() {
const routerValue = createBrowserRouter(
createRoutesFromElements(
  <>
  <Route element={<Rootlayout1/>}>
    <Route path="/" element={<Home1Index/>}></Route>
    <Route path="/home2" element={<Home2Index/>}></Route>
    <Route path="/blog" element={<BlogIndex/>}></Route>
  </Route>
  </>
));
  return <RouterProvider router={routerValue} />;
}

export default App
