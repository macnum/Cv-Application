import { useState } from 'react';
import Navbar from './components/Navbar';
import CVPreview from './components/CVPreview';
import Editor from './components/Editor';

import './App.css';

const samplePersonalInfo = {
	fullName: 'Alexander Smith',
	profession: 'Full Stack Developer',
	location: 'Lagos, Nigeria',
	email: 'alexander.smith@example.com',
	about: 'Full stack developer who enjoys building clean, simple web apps.',
};

const sampleEducationList = [
	{
		id: 'sample-edu-1',
		institution: 'University of Manchester',
		degree: 'BSc. in Science',
		fieldOfStudy: 'Computer Science',
		startDate: '2015-09-01',
		endDate: '2019-07-01',
	},
];

const sampleExperienceList = [
	{
		id: 'sample-exp-1',
		company: 'Example Inc',
		position: 'Full Stack Developer',
		location: 'Lagos',
		startDate: '2021-03-01',
		endDate: '',
		description:
			'Built and maintained web apps with React and Node.js, and set up mail and hosting for the team.',
	},
];

const sampleSkills = ['HTML', 'CSS', 'JavaScript', 'React'];

const emptyPersonalInfo = {
	fullName: '',
	profession: '',
	location: '',
	email: '',
	about: '',
};

const emptyEducation = {
	institution: '',
	degree: '',
	fieldOfStudy: '',
	startDate: '',
	endDate: '',
};

const emptyExperience = {
	company: '',
	position: '',
	location: '',
	startDate: '',
	endDate: '',
	description: '',
};

function App() {
	const [personalInfo, setPersonalInfo] = useState(samplePersonalInfo);
	const [education, setEducation] = useState(emptyEducation);
	const [experience, setExperience] = useState(emptyExperience);
	const [educationList, setEducationList] = useState(sampleEducationList);
	const [experienceList, setExperienceList] = useState(sampleExperienceList);
	const [skills, setSkills] = useState(sampleSkills);

	const [resetKey, setResetKey] = useState(0);

	function handleClearAll() {
		setPersonalInfo(emptyPersonalInfo);
		setEducation(emptyEducation);
		setExperience(emptyExperience);
		setEducationList([]);
		setExperienceList([]);
		setSkills([]);
		setResetKey(resetKey + 1);
	}

	function handleLoadSample() {
		setPersonalInfo(samplePersonalInfo);
		setEducation(emptyEducation);
		setExperience(emptyExperience);
		setEducationList(sampleEducationList);
		setExperienceList(sampleExperienceList);
		setSkills(sampleSkills);
		setResetKey(resetKey + 1);
	}

	return (
		<>
			<Navbar />
			<div className="toolbar">
				<button
					type="button"
					className="ghost"
					onClick={handleLoadSample}
				>
					Load sample
				</button>
				<button
					type="button"
					className="danger"
					onClick={handleClearAll}
				>
					Clear CV
				</button>
				<button type="button" onClick={() => window.print()}>
					Download PDF
				</button>
			</div>
			<main className="app-layout">
				<Editor
					key={resetKey}
					personalInfo={personalInfo}
					setPersonalInfo={setPersonalInfo}
					education={education}
					setEducation={setEducation}
					experience={experience}
					setExperience={setExperience}
					skills={skills}
					setSkills={setSkills}
					experienceList={experienceList}
					setExperienceList={setExperienceList}
					educationList={educationList}
					setEducationList={setEducationList}
				/>
				<CVPreview
					personalInfo={personalInfo}
					skills={skills}
					experienceList={experienceList}
					educationList={educationList}
				/>
			</main>
		</>
	);
}

export default App;
