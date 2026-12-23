import { Outlet } from "react-router-dom";

import { Navbar } from "../../Components/layout/Navbars";
import { Footer } from "../../Components/layout/footer";

const PublicLayout = () => {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default PublicLayout;