import { Outlet } from "react-router-dom";

import { Navbar } from "../../Components/layout/Navbars";
import { Footer } from "../../Components/layout/footer";
import { ProgressBar } from "../../Components/layout/Navbars";

const PublicLayout = () => {
  return (
    <>
      <ProgressBar />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default PublicLayout;