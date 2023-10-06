import { Outlet } from "react-router-dom";



const Root = () => {
  return (
    <div className="font-mukta text-me-text">
        <Outlet></Outlet>
    </div>
  );
};

export default Root;
