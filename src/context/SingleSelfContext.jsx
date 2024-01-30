import { useState, createContext } from 'react';
import { singleSelfData as singleSelfDataJson } from '../data/singleSelfData';

const SingleSelfContext = createContext();

export const SingleSelfProvider = ({ children }) => {
	const [singleSelfData, setSingleSelfData] = useState(
		singleSelfDataJson
	);

	return (
		<SingleSelfContext.Provider
			value={{ singleSelfData, setSingleSelfData }}
		>
			{children}
		</SingleSelfContext.Provider>
	);
};

export default SingleSelfContext;