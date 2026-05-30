import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-8">
          <Outlet></Outlet>
        </main>

        <Footer />
      </div>
    </>
  );
}
