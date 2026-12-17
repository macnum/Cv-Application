function formatDate(dateString) {
	if (!dateString) return '';
	return new Date(dateString).toLocaleDateString('en-US', {
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

export default function CVPreview({
	personalInfo,
	educationList,
	experienceList,
	skills,
}) {
	return (
		<div className="cv-preview">
			<PersonalInfoSection personalInfo={personalInfo} />
			<EducationSection educationList={educationList} />
			<ExperienceSection experienceList={experienceList} />
			<SkillsSection skills={skills} />
		</div>
	);
}

function PersonalInfoSection({ personalInfo }) {
	return (
		<div className="personal-info-section">
			{personalInfo.fullName && <h1>{personalInfo.fullName}</h1>}
			{personalInfo.profession && <p>{personalInfo.profession}</p>}
			{personalInfo.location && <p>{personalInfo.location}</p>}
			{personalInfo.email && <p>{personalInfo.email}</p>}
			{personalInfo.about && (
				<p className="about">{personalInfo.about}</p>
			)}
		</div>
	);
}

function EducationSection({ educationList }) {
	if (educationList.length === 0) return null;
	return (
		<div className="education-section">
			{educationList.map((school) => (
				<div key={school.id} className="school">
					{school.institution && <h2>{school.institution}</h2>}
					{school.degree && <p>{school.degree}</p>}
					{school.fieldOfStudy && <p>{school.fieldOfStudy}</p>}
					{school.startDate && (
						<p>
							{formatDate(school.startDate)} -{' '}
							{school.endDate
								? formatDate(school.endDate)
								: 'Present'}
						</p>
					)}
				</div>
			))}
		</div>
	);
}

function ExperienceSection({ experienceList }) {
	if (experienceList.length === 0) return null;

	return (
		<div className="experience-section">
			{experienceList.map((job) => (
				<div key={job.id} className="job">
					{job.company && <h2>{job.company}</h2>}
					{job.position && <p>{job.position}</p>}
					{job.location && <p>{job.location}</p>}
					{job.startDate && (
						<p>
							{formatDate(job.startDate)} -{' '}
							{job.endDate ? formatDate(job.endDate) : 'Present'}
						</p>
					)}
					{job.description && <p>{job.description}</p>}
				</div>
			))}
		</div>
	);
}

function SkillsSection({ skills }) {
	if (skills.length === 0) return null;
	return (
		<div className="skill-section">
			<h2>Skills</h2>
			<ul>
				{skills.map((skill) => (
					<li key={skill}>{skill}</li>
				))}
			</ul>
		</div>
	);
}
