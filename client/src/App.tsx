import { Outlet } from "react-router-dom";
import Header from "@/shared/layout/header";
import { Toaster } from "@/shared/ui/sonner";
import Footer from "@/shared/layout/footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
        <Toaster />
      </main>
      <Footer />
    </div>
  );
}

export default App;
