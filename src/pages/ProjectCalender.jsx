import ProjectCalenderGallery from '../components/projects/ProjectCalenderGallery';
import ProjectCalenderHeader from '../components/projects/ProjectCalenderHeader';
import ProjectCalenderInfo from '../components/projects/ProjectCalenderInfo';
import { SingleProjectProvider } from '../context/SingleProjectContext';
import { motion } from 'framer-motion';

const ProjectCalender = () => {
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
                <ProjectCalenderHeader />
                <ProjectCalenderGallery />
                <ProjectCalenderInfo />
                
            </SingleProjectProvider>
        </motion.div>
    );
};

export default ProjectCalender;
