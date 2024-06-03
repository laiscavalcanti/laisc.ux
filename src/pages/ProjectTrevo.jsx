import ProjectTrevoGallery from '../components/projects/ProjectTrevoGallery';
import ProjectTrevoHeader from '../components/projects/ProjectTrevoHeader';
import ProjectTrevoInfo from '../components/projects/ProjectTrevoInfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectTrevo = () => {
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
				<ProjectTrevoHeader />
				<ProjectTrevoGallery />
				<ProjectTrevoInfo />
				
			</SingleProjectProvider>
		</motion.div>
	);
};

export default ProjectTrevo;
