import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <section className="bg-white h-full w-full flex items-start relative">
      <Sidebar />
      <div className="ml-0 lg:ml-66.75 w-full lg:w-[calc(100vw-267px)] px-13.5 py-12.5">
        <Navbar />
        <Outlet />
      </div>
    </section>
  );
};

export default Layout;
