import Navbar from "../components/NavBar";

const MainLayout = (props) => {
  return (
    <div class="min-h-screen bg-[#FAF5E9] dark:bg-[#1E1E1E] transition-all duration-300 ease-in-out">
      <Navbar />
      <main class="py-8 px-2 mt-5">{props.children}</main>
    </div>
  );
};

export default MainLayout;
