import { useContext } from "react";
import SingleProjectContext from "../../context/SingleProjectContext";

const ProjectGallery = () => {
  const { singleProjectData } = useContext(SingleProjectContext);

  return (
    <div className=" mt-12">
      {singleProjectData.ProjectImages.map((project) => {
        return (
          <div className=" mb-10 sm:mb-0" key={project.id}>
            <img
              src={project.img}
              className="w-full h-12 rounded-xl cursor-pointer shadow-lg sm:shadow-none"
              alt={project.title}
              key={project.id}
          
            />
          </div>
        );
      })}
    </div>
  );
};

export default ProjectGallery;
