import Root from "../layout/Root";
import { createBrowserRouter } from "react-router-dom";
import Home from '../pages/home/Home';
import Portfolio from "../pages/portfolio/Portfolio";
import Blog from "../pages/blog/Blog";
import Contact from "../pages/contact/Contact";
import Shop from "../pages/shop/Shop";


const routes = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      children: [
        {
            path: "/",
            element: <Home></Home>
        },
        {
            path: "/portfolio",
            element: <Portfolio></Portfolio>
        },
        {
          path: "/contact",
          element: <Contact></Contact>
        },
        {
            path: "/blog",
            element: <Blog></Blog>
        },
        {
            path: "/shop",
            element: <Shop></Shop>
        },
      ]
    },
  ]);

export default routes;