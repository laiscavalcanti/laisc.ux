import cover from "../../images/cover-sg.webp";

const ProjectStyleGuideGallery = () => {
  return (
    <div className=" mt-12">
      <div className=" mb-10 sm:mb-0">
        <img
          src={cover}
          className="w-full h-16 rounded-xl cursor-pointer shadow-lg sm:shadow-none"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default ProjectStyleGuideGallery;
