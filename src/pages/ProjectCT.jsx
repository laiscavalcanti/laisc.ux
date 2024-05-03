import ProjectCTGallery from '../components/projects/ProjectCTGallery';
import ProjectCTHeader from '../components/projects/ProjectCTheader';
import ProjectCTInfo from '../components/projects/ProjectCTinfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectCT = () => {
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
				<ProjectCTHeader />
				<ProjectCTGallery />
				<ProjectCTInfo />
				
			</SingleProjectProvider>
		</motion.div>
	);
};

export default ProjectCT;