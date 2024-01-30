import ProjectSelfGallery from '../components/projects/ProjectSelfGallery';
import SelfSingleHeader from '../components/projects/ProjectSelfHeader';
import ProjectRelatedProjects from '../components/projects/ProjectRelatedProjects';
import ProjectSelfC from '../components/projects/ProjectSelfC';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectSelfCheckout = () => {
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
				<SelfSingleHeader />
				<ProjectSelfGallery />
				<ProjectSelfC />
			
			</SingleProjectProvider>
		</motion.div>
	);
};

export default ProjectSelfCheckout;
