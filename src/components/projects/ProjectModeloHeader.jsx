import { FiClock, FiTag } from "react-icons/fi";

const ProjectModeloHeader = () => {
  return (
    <div>
      <p className="font-general-medium text-left text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-14 sm:mt-20 mb-7">
       Painel OKR's para Modelo
      </p>
      <div className="flex">
        <div className="flex items-center mr-10">
          <FiClock className="text-lg text-ternary-dark dark:text-ternary-light" />
          <span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
            Julho - 2024
          </span>
        </div>
        <div className="flex items-center">
          <FiTag className="text-lg text-ternary-dark dark:text-ternary-light" />
          <span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
            Painel OKR / Tabela / Assessibilidade / UX
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProjectModeloHeader;