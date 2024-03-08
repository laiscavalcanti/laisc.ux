import ProjectStyleGuideGallery from '../components/projects/ProjectStyleGuideGallery';
import ProjectStyleGuideHeader from '../components/projects/ProjectStyleGuideHeader';
import ProjectStyleGuideInfo from '../components/projects/ProjectStyleGuideInfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectStyleGuide = () => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1, delay: 1 }}
			transition={{
				ease: 'easeInOut',
				duration: 0.6,
				delay: 0.15,
			}}
			className="container mx-auto mt-5 sm:mt-10"
		>
			<SingleProjectProvider>
				<ProjectStyleGuideHeader />
				<ProjectStyleGuideGallery />
				<ProjectStyleGuideInfo />
				
			</SingleProjectProvider>
		</motion.div>
	);
};

export default ProjectStyleGuide;