function matchSkills(resume, requiredSkills) {
    const text = resume.toLowerCase();

    const matchedSkills = requiredSkills.filter(
        skill => text.includes(skill.toLowerCase())
    );

    const missingSkills = requiredSkills.filter(
        skill => !matchedSkills.includes(skill)
    );

    const score = requiredSkills.length
        ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
        : 0;

    return {
        matchedSkills,
        missingSkills,
        score
    };
}

module.exports = matchSkills;