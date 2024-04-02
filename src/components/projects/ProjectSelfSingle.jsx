import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import cover from '../../images/icg-cover1.png'

const ProjectSelfSingle = () => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1, delay: 1 }}
			transition={{
				ease: 'easeInOut',
				duration: 0.7,
				delay: 0.15,
			}} 
		>
			<Link to="/projects/self-checkout" aria-label="Single Project">
				<div className="rounded-xl shadow-lg hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark">
					<div>
						<img
							src={cover}
							className="rounded-t-xl border-none"
							alt="Single Project"
							loading="lazy"
						/>
					</div>
					<div className="text-center px-4 py-6">
						<p className="font-general-medium text-lg md:text-xl sm:text-xl text-ternary-dark dark:text-ternary-light2 mb-2">
						Instituto de Geociências da UFMG
						</p>
						<span className="text-lg text-ternary-dark dark:text-ternary-light2">
							UI/Prototipação
						</span>
					</div>
				</div>
			</Link>
		</motion.div>
	);
};

export default ProjectSelfSingle;
