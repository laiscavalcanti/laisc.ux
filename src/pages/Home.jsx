import { Link } from "react-router-dom";
import AppBanner from "../components/shared/AppBanner";
import ProjectsGrid from "../components/projects/ProjectsGrid";
import { ProjectsProvider } from "../context/ProjectsContext";
import Button from "../components/reusable/Button";
import feedback from "../images/frame3.jpg";

const Home = () => {
  return (
    <div className="container mx-auto">
      <AppBanner />

      <ProjectsProvider>
        <ProjectsGrid />
      </ProjectsProvider>

      <div className="mt-8 sm:mt-10 flex justify-center">
        <Link
          to="/projects"
          className="font-general-medium flex items-center px-6 py-3 rounded-lg shadow-lg hover:shadow-xl bg-indigo-500 hover:bg-indigo-600 focus:ring-1 focus:ring-indigo-900 text-white text-lg sm:text-xl duration-300"
          aria-label="More Projects"
        >
          <Button title="Mais projetos" />
        </Link>
      </div>
      <div className="mt-8 w-full md:w-2/3 sm:gap-10 ">
        <p className="font-general-medium text-center text-3xl sm:text-4xl font-medium text-primary-dark dark:text-primary-light mt-14 sm:mt-20 mb-7">
          Feedbacks
        </p>
		<div>
                <img
                  src={feedback}
                 
                  className="rounded-t-xl border-none"
                  loading="lazy"
                />
              </div>
      </div>

      <div className="mt-8 sm:mt-10 flex justify-center">
        <section className="py-5 sm:py-10 mt-5 sm:mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-6 sm:gap-10"></div>
        </section>
      </div>
    </div>
  );
};

export default Home;
