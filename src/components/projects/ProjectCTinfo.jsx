
import video from "../../images/ct-video2.mp4";
import { motion } from "framer-motion";

const ProjectCTInfo = () => {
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
                  <span className="ml-2 py-8 ">
                    Startup
                  </span>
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
             Pesquisa, produto, prototipação, UI, Usabilidade
            </p>
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Notion, Google Forms
              </p>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Resumo do projeto
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Durante o processo de estudo e desenvolvimento do aplicativo para
            trading e rede social de criptomoedas, conduzi uma pesquisa
            abrangente para compreender as necessidades dos potenciais usuários.
            Baseado nos insights coletados, optei por seguir um modelo MVP
            (Minimum Viable Product). Foco inicial foi na criação de telas que
            oferecessem funcionalidades essenciais de trading, como compra e
            venda de criptomoedas, além de recursos básicos de uma rede social,
            como perfis de usuário e interações sociais. Após o lançamento do
            MVP, coletei feedback dos usuários para guiar iterações e
            aprimoramentos na plataforma. Este projeto representou uma
            oportunidade valiosa para aplicar meus conhecimentos teóricos em um
            contexto prático, além de aprimorar minhas habilidades em design de
            interface. Estou comprometido em continuar aprendendo e
            aperfeiçoando minhas habilidades para oferecer experiências de
            usuário cada vez mais relevantes e eficazes.
          </p>
        
          <video src={video} width="750" height="500" controls>
     </video>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCTInfo;
