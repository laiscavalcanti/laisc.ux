import { useContext } from "react";
import Image1 from "../../images/img1-2.png";
import Image2 from "../../images/img3.png";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ProjectSingle from "./ProjectSingle";
import ProjectSelfSingle from "./ProjectSelfSingle";
import { ProjectsContext } from "../../context/ProjectsContext";
import ProjectsFilter from "./ProjectsFilter";

const ProjectsGrid = () => {
  const {
    projects,
    searchProject,
    setSearchProject,
    searchProjectsByTitle,
    selectProject,
    setSelectProject,
    selectProjectsByCategory,
  } = useContext(ProjectsContext);

  return (
    <section className="py-5 sm:py-10 mt-5 sm:mt-10">
      <div className="text-center">
        <p
          className="font-general-medium text-2xl sm:text-4xl mb-1 text-ternary-dark dark:text-ternary-light
				"
        >
          Projetos
        </p>
      </div>

      <div className="mt-10 sm:mt-16"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-6 sm:gap-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/projects/single-project" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img src={Image1} className="rounded-t-xl border-none" />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-lg md:text-xl sm:text-xl text-ternary-dark dark:text-ternary-light2 mb-2">
                  Identificação de Padrões Criminais com IA em BOs
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
               <br></br>
               <br></br>
          
              </div>
            </div>
          </Link>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, delay: 1 }}
          transition={{
            ease: "easeInOut",
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <Link to="/" aria-label="Single Project">
            <div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
              <div>
                <img src={Image2} className="rounded-t-xl border-none" />
              </div>
              <div className="text-center px-4 py-6">
                <p className="font-general-medium text-lg md:text-xl sm:text-xl text-ternary-dark dark:text-ternary-light2 mb-2">
                Primeiro carrinho para Alura para Empresas
                </p>
                <span className="text-lg text-ternary-dark dark:text-ternary-light2">
                  Pesquisa e Prototipação
                </span>
                <p className="text-xs font-medium text-ternary-dark dark:text-ternary-light2">
                  cooming soon
                </p>
              </div>
            </div>
          </Link>
        </motion.div>
       
      </div>
    </section>
  );
};

export default ProjectsGrid;
