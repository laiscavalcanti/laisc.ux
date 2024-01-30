import { useContext } from "react";
import SingleProjectContext from "../../context/SingleProjectContext";
import Exemple from "../../images/mobile-project-1.jpg";
import { motion } from "framer-motion";

const ProjectSelfC = () => {
  const { singleProjectData } = useContext(SingleProjectContext);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, delay: 1 }}
      transition={{
        ease: "easeInOut",
        duration: 0.6,
        delay: 0.15,
      }}
      className=" mx-auto  sm:mt-10"
    >
     
      <div className="block sm:flex gap-0 sm:gap-10 mt-14">
        <div className="w-full sm:w-1/3 text-left">
          {/* Single project client details */}
          
        
        {/*  Single project right section */}
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-2xl font-bold mb-7">
            Em construção
          </p>
    
        </div>
      </div>
      </div>

    </motion.div>
  );
};

export default ProjectSelfC;
