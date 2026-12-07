import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 min-h-0">
        <aside className="hidden md:block w-80 border-r border-r-gray-300">
          <Sidebar />
        </aside>
        <main className="flex justify-center items-center flex-1 pb-16 m-8">{children}</main>
      </div>

    </div>
  );
}

export default MainLayout;