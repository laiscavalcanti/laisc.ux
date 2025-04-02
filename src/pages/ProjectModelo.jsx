import ProjectModeloGallery from '../components/projects/ProjectModeloGallery';
import ProjectModeloHeader from '../components/projects/ProjectModeloHeader';
import ProjectModeloInfo from '../components/projects/ProjectModeloInfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectModelo = () => {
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
				<ProjectModeloHeader />
				<ProjectModeloGallery />
				<ProjectModeloInfo />
				
			</SingleProjectProvider>
		</motion.div>
	);
};

export default ProjectModelo;
