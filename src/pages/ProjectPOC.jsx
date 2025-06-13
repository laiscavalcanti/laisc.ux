import ProjectPOCGallery from '../components/projects/ProjectPOCGallery';
import ProjectPOCHeader from '../components/projects/ProjectPOCHeader';
import ProjectPOCInfo from '../components/projects/ProjectPOCInfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectPOC = () => {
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
                <ProjectPOCHeader />
                <ProjectPOCGallery />
                <ProjectPOCInfo />
                
            </SingleProjectProvider>
        </motion.div>
    );
};

export default ProjectPOC;
