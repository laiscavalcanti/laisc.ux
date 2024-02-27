import { useContext } from "react";
import SingleProjectContext from "../../context/SingleProjectContext";
import bm1 from "../../images/bm1.png";
import bm2 from "../../images/bm2.png";
import p1 from "../../images/p1.png";
import p2 from "../../images/p2.png";
import icgold1 from "../../images/icg-old.png";
import icgold2 from "../../images/igc-old.png";
import icgold3 from "../../images/icg-old2.png";
import arqinfo from "../../images/arq-info.png";
import wire from "../../images/wire.png";
import sg from "../../images/style-guide.png";
import gif from "../../images/giff1.gif";
import gif2 from "../../images/gif2.gif";
import gif3 from "../../images/gif3.gif";

import { motion } from "framer-motion";

const ProjectSelfC = () => {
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
              Sobre o Cliente
            </p>
            <ul className="leading-loose">
              <li className="font-general-regular py-8 text-ternary-dark dark:text-ternary-light">
                <div className="">
                  <span className="font-bold py-8 ">Cliente:</span>
                  <span className="ml-2 py-8 ">
                    Professores, Técnicos de TI, pesquisadores, discentes e
                    público em geral interessado em informações sobre o IGC.
                  </span>
                </div>
                <div className="">
                  <span className="font-bold py-8">Website: </span>
                  <a
                    className={
                      "hover:underline hover:text-indigo-500 dark:hover:text-indigo-400 cursor-pointer duration-300 ml-2"
                    }
                    aria-label="Project Website and Phone"
                    target="_blank"
                    href="https://www.igc.ufmg.br/"
                  >
                    www.igc.ufmg.br/
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Single project objectives */}
          <div className="mb-7">
            <p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Objetivo
            </p>
            <p className="font-general-regular text-primary-dark dark:text-ternary-light">
              Planejamento e gerenciamento do projeto, design UX/UI
            </p>
          </div>
          <div className="mb-7">
            <p className="font-general-regular text-2xl sm:text-base font-semibold text-ternary-dark dark:text-ternary-light mb-2">
              Tools & Technologies
            </p>
            <div className="mb-7">
              <p className="font-general-regular text-primary-dark dark:text-ternary-light">
                Figma, Wordpress, Trello
              </p>
            </div>
          </div>
        </div>
        <div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-4xl font-bold mb-7">
            Como tudo começou
          </p>

          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Em Novembro de 2022 o coordenador do Instituto de Geociências da
            UFMG entrou em contato para ajudá-lo em uma missão: renovar o site
            oficial do IGC, um projeto muito esperado por todo o corpo docente
            da instituição. O site do IGC não havia passado por nenhuma
            reformulação nos últimos oito anos e estava defasado em relação a
            novas tecnologias. Ele não era responsivo e foi desenvolvido em
            Joomla, uma linguagem que não tem mais aderência no mercado. Mas não
            apenas isso. À medida que o volume de informações sobre simpósios,
            concursos e editais crescia, o site tornava-se cada vez mais confuso
            e difícil de ser mantido. Era preciso reformá-lo urgentemente e
            organizar toda a informação que residia lá.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Embora ambos os lados estivessem cientes do problema, havia vários
            obstáculos que tornavam o processo ainda mais desafiador. O
            orçamento era limitado e o tempo de execução também: era preciso ter
            as telas em 60 dias úteis, antes do recesso de final de ano da
            Universidade. Além disso, não havia previsão orçamentária para o
            planejamento, mas apenas para a sua execução. Mesmo assim, fiz
            questão que se fizesse algum tipo de pesquisa com usuários.
            Desenvolvi proto-personas que serviram para validar algumas escolhas
            que seriam tomadas em relação ao design do site.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Este projeto representa um processo abrangente de design de UX que
            abordou questões do mundo real, desde análise de dados até testes de
            usuário, e resultou em uma ferramenta valiosa para o campo da
            segurança pública.
          </p>
        </div>
      </div>
      <div></div>
      <section className="block sm:flex sm:gap-10 w-full">
        <div className="sm:w-1/4"></div>
        <div className="flex justify-end flex-col sm:w-2/3">
          <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold">
            Proto-Persona:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            O públic-alvo do site está reunido entre estudantes, professores e
            corpo administrativo. Para isso, duas proto-personas foram criadas
            para vizualizarmos que seriam nossos usuários. Os estudantes que
            usam o site para se mater informado, acompanhar a agenda e acessar
            documentos do Instituto.
          </p>
          <div>
            <img
              src={p1}
              className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
            />
            <br></br>
            <img
              src={p2}
              className="w-full h-12 rounded-xl  cursor-pointer shadow-lg sm:shadow-none"
            />
          </div>
          <p className="font-general-regular mt-8 mb-4 text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Benchmarking:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Aqui, me dediquei a entender mais como outros sites de institutos de
            esnino funcionam. Desde como organizam de informação como a
            disposição dos elementos, testando todos os fluxos dos sites
            observando o layout. Alguns exemplos de sites que investiguei:
          </p>
          <img
            src={bm1}
            className="w-full h-12 rounded-xl cursor-pointer mb-8 shadow-lg sm:shadow-none"
          />
          <br></br>
          <span></span>
          <br></br>
          <img
            src={bm2}
            className="w-full h-12 rounded-xl cursor-pointer shadow-lg  sm:shadow-none"
          />
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mt-8">
            O site atual do IGC
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Desde o início tive consciência que o maior desafio seria
            reorganizar as informações de acordo com uma nova lógica. O site do
            IGC estava muito problemático: não havia um identidade visual bem
            definida, nem padrões nos elementos assim como hierarquia das
            informações - era uma grande depósito de links.
          </p>
          <br></br>
          <img
            src={icgold1}
            className="w-full h-10 rounded-xl  cursor-pointer mb-8 shadow-lg sm:shadow-none"
          />
          <img
            src={icgold2}
            className="w-full h-12 rounded-xl cursor-pointer mb-8 shadow-lg sm:shadow-none"
          />
          <img
            src={icgold3}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Problmea e solução
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Para me auxiliar com o desenvolvimento do site, contei com o
            trabalho de outro programador e a colaboração da equipe de TI do
            IGC. O Instituto criou ainda uma comissão de professores e técnicos
            para monitorar a execução do projeto. Foram realizadas quatro
            reuniões antes da apresentação e validação das telas do futuro site.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Protótipo
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            A comissão do site que nos acompanhou ao longo do projeto, nos
            passou um documento que estavam dispostas as informações que eram
            necessárias estar no site. A partir de ínicio, fiz o sitemap:
          </p>
          <img
            src={arqinfo}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Depois, desenvolvemos o protótipo de baixa fidelidade, os
            wireframes.
          </p>
          <img
            src={wire}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Em seguida, trabalhei na identidade visual que o site teria a partir
            da logo oficial do instituto. As cores da logo foram meu ponto de
            partida para definir as que iriam compor o layout.
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Os componentes criados no style-guide foi adicionada em uma página
            do style onde e acessado o código referente ao componente:
          </p>
          <img
            src={gif3}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            O próximo passo foi criar as telas de alta fidelidade. Foi um
            processo construído e aprovado pela comissão do site do IGC:
          </p>
          <img
            src={gif2}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Tivemos o cuidado em organizar a informação em páginas como
            departamento e graduação que contém muito conteúdo. Foi um desafio
            organizar as informações para que ficassem dispostas de forma clara
            e que comteplasse todo o conteúdo que cada página precisa ter.
          </p>
          <img
            src={gif}
            className="w-full h-12 rounded-xl mb-8 cursor-pointer shadow-lg sm:shadow-none"
          />
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Reflexões
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            É sempre um desafio tornar um site institucional intuitivo e claro
            para o público não especializado. Mais difícil ainda é fazê-lo e ao
            mesmo tempo organizar um volume considerável de informações como o
            do Instituto de Geociências. Mesmo com todas as dificuldades, a
            comissão aprovou os protótipos com unanimidade. O site está em fase
            de desenvolvimento, com previsão para ser lançado em Maio/Junho de
            2023.
          </p>
          <p className="font-general-regular text-primary-dark dark:text-primary-light text-3xl font-bold mb-7">
            Conclusão:
          </p>
          <p className="font-general-regular mb-5 text-lg text-ternary-dark dark:text-ternary-light">
            Este projeto me trouxe mais poder ao meu processo e pensamento de
            design centrado no usuário somado à inovação que a PNL traz ao
            Serviço Público Brasileiro. Demonstra como os princípios de UX podem
            ser aplicados para resolver desafios do mundo real e resultar em uma
            solução que melhora a vida e o trabalho dos profissionais da
            segurança civil do Brasil.
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default ProjectSelfC;
