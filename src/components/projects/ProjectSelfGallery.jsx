import { useContext } from "react";
import SingleSelfContext from "../../context/SingleSelfContext";

const ProjectSelfGallery = () => {
  const { singleSelfData } = useContext(SingleSelfContext);

  return (
    <div className=" mt-12">
      {singleSelfData.ProjectImages.map((project) => {
        return (
          <div className=" mb-10 sm:mb-0" key={project.id}>
            <img
              src={project.img}
              className="w-full h-16 rounded-xl cursor-pointer shadow-lg sm:shadow-none"
              alt={project.title}
              key={project.id}
			
            />
          </div>
        );
      })}
    </div>
  );
};

export default ProjectSelfGallery;
