
import { createBrowserRouter } from "react-router-dom";
import Root from "../components/root/Root";
import Home from "../components/home/Home";
import Portfolio from './../components/portfolio/Portfolio';
import Contact from './../components/contact/Contact';
import Blog from './../components/blog/Blog';
import Shop from './../components/shop/Shop';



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