import { motion } from "framer-motion";

const ProjectCalenderInfo = () => {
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
        <div className="sm:w-1/4 w-1/4 sm:h-full h-full rounded-md sm:px-2 px-8 pt-8 text-left dark:bg-card-secondary-dark sm:bg-card-secondary-dark">
          {/* Single project client details */}
          <div className="mb-7  py-8">
            <p className="font-general-regular mp-8 mb-4 sm:text-base text-2xl font-semibold text-secondary-dark dark:text-ternary-light  mt-4">
              Sobre o público
            </p>
            <ul className="leading-loose">
              <li className="font-general-regular py-8 text-ternary-dark dark:text-ternary-light">
                <div className="">
                  <span className="font-bold py-8 ">Cliente:</span>
                  <span className="ml-2 py-8 ">Cliente Interno</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Single project objectives */}
          <div className="mb-7">
            <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Responsabilidades
            </p>
            <p className="font-general-regular text-primary-dark dark:text-ternary-light">
              Research, produto, prototipação, UI, navegação
            </p>
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Notion, Figjam
              </p>
            </div>
            <div className=" dark:text-ternary-light py-8">
              <span className="font-medium  py-8">Notion: </span>
              <a
                className={
                  "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300 ml-2"
                }
                aria-label="Project Website and Phone"
                target="_blank"
                href="http://bit.ly/4n9bmjZ"
              >
                http://bit.ly/4n9bmjZ
              </a>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Resumo do projeto
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Este projeto surgiu a partir de uma necessidade real de um cliente
            que buscava uma forma mais clara e eficiente de visualizar todas as
            suas demandas com prazo dentro do sistema. A proposta foi criar uma
            visualização em formato de calendário, com diferentes modos de
            exibição (diário, semanal, mensal e anual) e filtros por tipo de
            demanda, usuário e entidade.
            <br></br>
            <br></br>
            Passei por todas as etapas de UX: desde uma pesquisa de benchmark
            rápida (desk research) para entender referências de mercado, até a
            criação de wireframes para validação interna com Produto e
            Desenvolvimento. Também trabalhei com a construção de componentes
            reutilizáveis no Figma, o que trouxe ganho de escala e eficiência
            para o projeto. Acesse a documentação do projeto:
            <br></br>
            <br></br>A entrega final foi um protótipo navegável, que ajudou o
            cliente a visualizar de forma realista como a solução funcionaria no
            sistema. O resultado foi bem recebido e o projeto seguiu para
            desenvolvimento.
            <br></br>
            <br></br>
            <a
              target="_blank"
              href="http://bit.ly/4n9bmjZ"
              className={
                "hover:underline hover:text-indigo-500 dark:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300"
              }
            >
             👉 Calendário Corporativo Integrado
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCalenderInfo;
