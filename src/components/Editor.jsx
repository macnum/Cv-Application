import { useState } from 'react';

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

export default function Editor({
	personalInfo,
	setPersonalInfo,
	education,
	setEducation,
	experience,
	setExperience,
	skills,
	setSkills,
	experienceList,
	setExperienceList,
	educationList,
	setEducationList,
}) {
	const [educationError, setEducationError] = useState('');
	const [experienceError, setExperienceError] = useState('');
	const [editingEducationId, setEditingEducationId] = useState(null);
	const [editingExperienceId, setEditingExperienceId] = useState(null);

	function handleChange(e) {
		setPersonalInfo({ ...personalInfo, [e.target.name]: e.target.value });
	}

	/* ---------- Education ---------- */

	function handleEducationChange(e) {
		setEducation({ ...education, [e.target.name]: e.target.value });
	}

	function handleEditEducation(school) {
		setEducation(school);
		setEditingEducationId(school.id);
	}

	function handleClearEducation() {
		setEducation(emptyEducation);
		setEditingEducationId(null);
		setEducationError('');
	}

	function handleRemoveEducation(schoolToRemoveId) {
		setEducationList(
			educationList.filter((school) => school.id !== schoolToRemoveId),
		);

		if (schoolToRemoveId === editingEducationId) {
			handleClearEducation();
		}
	}

	function handleAddEducation() {
		if (!education.institution.trim() || !education.degree.trim()) {
			setEducationError('Institution and degree are required');
			return;
		}

		setEducationError('');

		if (editingEducationId !== null) {
			setEducationList(
				educationList.map((school) =>
					school.id === editingEducationId ? education : school,
				),
			);
			setEditingEducationId(null);
		} else {
			setEducationList([
				...educationList,
				{ ...education, id: crypto.randomUUID() },
			]);
		}

		setEducation(emptyEducation);
	}

	/* ---------- Experience ---------- */

	function handleExperienceChange(e) {
		setExperience({ ...experience, [e.target.name]: e.target.value });
	}

	function handleEditExperience(job) {
		setExperience(job);
		setEditingExperienceId(job.id);
	}

	function handleClearExperience() {
		setExperience(emptyExperience);
		setEditingExperienceId(null);
		setExperienceError('');
	}

	function handleRemoveExperience(experienceToRemoveId) {
		setExperienceList(
			experienceList.filter((job) => job.id !== experienceToRemoveId),
		);

		if (experienceToRemoveId === editingExperienceId) {
			handleClearExperience();
		}
	}

	function handleAddExperience() {
		if (!experience.company.trim() || !experience.position.trim()) {
			setExperienceError('Company and position are required');
			return;
		}

		setExperienceError('');

		if (editingExperienceId !== null) {
			setExperienceList(
				experienceList.map((job) =>
					job.id === editingExperienceId ? experience : job,
				),
			);
			setEditingExperienceId(null);
		} else {
			setExperienceList([
				...experienceList,
				{ ...experience, id: crypto.randomUUID() },
			]);
		}

		setExperience(emptyExperience);
	}

	return (
		<div className="editor">
			<PersonalInfoForm
				personalInfo={personalInfo}
				handleChange={handleChange}
			/>
			<EducationForm
				education={education}
				educationList={educationList}
				educationError={educationError}
				isEditing={editingEducationId !== null}
				handleEducationChange={handleEducationChange}
				handleAddEducation={handleAddEducation}
				handleEditEducation={handleEditEducation}
				handleRemoveEducation={handleRemoveEducation}
				handleClearEducation={handleClearEducation}
			/>
			<ExperienceForm
				experience={experience}
				experienceList={experienceList}
				experienceError={experienceError}
				isEditing={editingExperienceId !== null}
				handleExperienceChange={handleExperienceChange}
				handleAddExperience={handleAddExperience}
				handleEditExperience={handleEditExperience}
				handleRemoveExperience={handleRemoveExperience}
				handleClearExperience={handleClearExperience}
			/>
			<SkillsForm skills={skills} setSkills={setSkills} />
		</div>
	);
}

function FormInput({
	label,
	name,
	value,
	onChange,
	placeholder,
	type = 'text',
}) {
	return (
		<div className="form-control">
			<label>
				{label}
				<input
					name={name}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					type={type}
				/>
			</label>
		</div>
	);
}

function PersonalInfoForm({ personalInfo, handleChange }) {
	return (
		<form>
			<FormInput
				label="Full Name:"
				name="fullName"
				value={personalInfo.fullName}
				onChange={handleChange}
				placeholder="Alexander Smith"
			/>
			<FormInput
				label="Current Role:"
				name="profession"
				value={personalInfo.profession}
				onChange={handleChange}
				placeholder="Software Developer"
			/>
			<FormInput
				label="Location:"
				name="location"
				value={personalInfo.location}
				onChange={handleChange}
				placeholder="eg. London"
			/>
			<FormInput
				label="Your Email:"
				name="email"
				type="email"
				value={personalInfo.email}
				onChange={handleChange}
			/>
			<div className="form-control">
				<label>
					About:
					<textarea
						name="about"
						value={personalInfo.about}
						onChange={handleChange}
						placeholder="A short summary about you"
					/>
				</label>
			</div>
		</form>
	);
}

function EducationForm({
	education,
	educationList,
	educationError,
	isEditing,
	handleEducationChange,
	handleAddEducation,
	handleEditEducation,
	handleRemoveEducation,
	handleClearEducation,
}) {
	return (
		<form>
			<ul>
				{educationList.map((school) => (
					<li key={school.id}>
						{school.institution}
						<span>
							<button
								type="button"
								onClick={() => handleEditEducation(school)}
							>
								Edit
							</button>
							<button
								type="button"
								onClick={() => handleRemoveEducation(school.id)}
							>
								Remove
							</button>
						</span>
					</li>
				))}
			</ul>

			<FormInput
				label="Institution Name:"
				name="institution"
				value={education.institution}
				onChange={handleEducationChange}
				placeholder="University Of Ibadan"
			/>
			<FormInput
				label="Degree:"
				name="degree"
				value={education.degree}
				onChange={handleEducationChange}
				placeholder="BSc. in Science"
			/>
			<FormInput
				label="Field of study:"
				name="fieldOfStudy"
				value={education.fieldOfStudy}
				onChange={handleEducationChange}
				placeholder="Computer Science"
			/>
			<FormInput
				label="Start Date:"
				name="startDate"
				type="date"
				value={education.startDate}
				onChange={handleEducationChange}
			/>
			<FormInput
				label="End Date:"
				name="endDate"
				type="date"
				value={education.endDate}
				onChange={handleEducationChange}
			/>
			{educationError && <p className="error">{educationError}</p>}
			<div className="form-control">
				<button type="button" onClick={handleAddEducation}>
					{isEditing ? 'Save changes' : 'Add School'}
				</button>
				<button type="button" onClick={handleClearEducation}>
					{isEditing ? 'Cancel' : 'Clear'}
				</button>
			</div>
		</form>
	);
}

function ExperienceForm({
	experience,
	experienceList,
	experienceError,
	isEditing,
	handleExperienceChange,
	handleAddExperience,
	handleEditExperience,
	handleRemoveExperience,
	handleClearExperience,
}) {
	return (
		<form>
			<ul>
				{experienceList.map((job) => (
					<li key={job.id}>
						{job.company}: {job.position}
						<span>
							<button
								type="button"
								onClick={() => handleEditExperience(job)}
							>
								Edit
							</button>
							<button
								type="button"
								onClick={() => handleRemoveExperience(job.id)}
							>
								Remove
							</button>
						</span>
					</li>
				))}
			</ul>

			<FormInput
				label="Company Name:"
				name="company"
				value={experience.company}
				onChange={handleExperienceChange}
				placeholder="Example Inc"
			/>
			<FormInput
				label="Job Title:"
				name="position"
				value={experience.position}
				onChange={handleExperienceChange}
				placeholder="FullStack Developer"
			/>
			<FormInput
				label="Location of Company:"
				name="location"
				value={experience.location}
				onChange={handleExperienceChange}
				placeholder="Lagos"
			/>
			<FormInput
				label="Start Date:"
				name="startDate"
				type="date"
				value={experience.startDate}
				onChange={handleExperienceChange}
			/>
			<FormInput
				label="End Date:"
				name="endDate"
				type="date"
				value={experience.endDate}
				onChange={handleExperienceChange}
			/>
			<div className="form-control">
				<label>
					What did you do?
					<textarea
						name="description"
						value={experience.description}
						onChange={handleExperienceChange}
					/>
				</label>
			</div>
			{experienceError && <p className="error">{experienceError}</p>}
			<div className="form-control">
				<button type="button" onClick={handleAddExperience}>
					{isEditing ? 'Save changes' : 'Add job'}
				</button>
				<button type="button" onClick={handleClearExperience}>
					{isEditing ? 'Cancel' : 'Clear'}
				</button>
			</div>
		</form>
	);
}

function SkillsForm({ skills, setSkills }) {
	const [newSkill, setNewSkill] = useState('');

	function handleAdd() {
		const trimmed = newSkill.trim();
		if (trimmed === '' || skills.includes(trimmed)) return;
		setSkills([...skills, trimmed]);
		setNewSkill('');
	}

	function handleRemove(skillToRemove) {
		setSkills(skills.filter((skill) => skill !== skillToRemove));
	}

	return (
		<div className="skills-form">
			{skills.length > 0 && <h2>Skills</h2>}
			<input
				value={newSkill}
				onChange={(e) => setNewSkill(e.target.value)}
			/>
			<button type="button" onClick={handleAdd}>
				Add
			</button>

			<ul>
				{skills.map((skill) => (
					<li key={skill}>
						{skill}
						<button
							type="button"
							onClick={() => handleRemove(skill)}
						>
							Remove
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}
