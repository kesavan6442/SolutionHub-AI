"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.matchStudentsForProject = matchStudentsForProject;
exports.matchFacultyForProject = matchFacultyForProject;
exports.matchIndustryForProject = matchIndustryForProject;
exports.matchUniversitiesForChallenge = matchUniversitiesForChallenge;
function matchStudentsForProject(project, students) {
    const reqSkills = project.requiredSkills || [];
    const reqTech = project.technologies || [];
    const requiredAll = new Set([...reqSkills, ...reqTech].map(s => s.toLowerCase()));
    if (requiredAll.size === 0) {
        requiredAll.add(project.category.toLowerCase());
    }
    const results = [];
    for (const student of students) {
        if (student.role !== 'STUDENT')
            continue;
        const studentSkills = [...(student.skills || []), ...(student.technologies || []), ...(student.interests || [])];
        const studentSkillsLower = studentSkills.map(s => s.toLowerCase());
        const matched = [];
        for (const req of requiredAll) {
            if (studentSkillsLower.some(sk => sk.includes(req) || req.includes(sk))) {
                matched.push(req);
            }
        }
        let score = Math.round((matched.length / Math.max(requiredAll.size, 1)) * 100);
        // Department relevance bonus
        if (student.department && project.category) {
            if ((project.category.includes('Water') || project.category.includes('Agriculture')) &&
                (student.department.includes('Civil') || student.department.includes('Biotech') || student.department.includes('EEE'))) {
                score = Math.min(100, score + 15);
            }
            else if (student.department.includes('CSE') || student.department.includes('IT') || student.department.includes('AI')) {
                score = Math.min(100, score + 10);
            }
        }
        score = Math.max(score, 50); // Minimum baseline match
        results.push({
            studentId: student.id || student._id,
            name: student.name,
            email: student.email,
            university: student.institution || 'IIT Madras',
            department: student.department || 'CSE',
            matchScore: score,
            matchingSkills: matched.length > 0 ? matched : ['Software Engineering', 'Problem Solving'],
            reason: `Matched based on ${matched.length} overlapping skill(s) and ${student.department || 'engineering'} domain relevance.`,
        });
    }
    return results.sort((a, b) => b.matchScore - a.matchScore);
}
function matchFacultyForProject(project, facultyList) {
    const reqSkills = project.requiredSkills || [];
    const reqTech = project.technologies || [];
    const requiredAll = new Set([...reqSkills, ...reqTech, project.category].map(s => s.toLowerCase()));
    const results = [];
    for (const faculty of facultyList) {
        if (faculty.role !== 'FACULTY')
            continue;
        const facultyExp = [...(faculty.expertise || []), ...(faculty.researchAreas || []), ...(faculty.technologies || [])];
        const facultyExpLower = facultyExp.map(e => e.toLowerCase());
        const matched = [];
        for (const req of requiredAll) {
            if (facultyExpLower.some(e => e.includes(req) || req.includes(e))) {
                matched.push(req);
            }
        }
        let score = Math.round((matched.length / Math.max(requiredAll.size, 1)) * 100);
        score = Math.max(score, 60);
        results.push({
            facultyId: faculty.id || faculty._id,
            name: faculty.name,
            email: faculty.email,
            university: faculty.institution || 'IIT Madras',
            department: faculty.department || 'Electrical Engineering',
            matchScore: score,
            matchingExpertise: matched.length > 0 ? matched : ['Research Leadership', 'Systems Engineering'],
            reason: `Expertise alignment in ${faculty.department || 'Engineering'} with ${matched.length} matching area(s).`,
        });
    }
    return results.sort((a, b) => b.matchScore - a.matchScore);
}
function matchIndustryForProject(project, industryList) {
    const reqTech = project.technologies || [];
    const requiredAll = new Set([...reqTech, project.category].map(s => s.toLowerCase()));
    const results = [];
    for (const ind of industryList) {
        if (ind.role !== 'INDUSTRY')
            continue;
        const domains = [...(ind.industryDomain || []), ...(ind.technologies || [])];
        const domainsLower = domains.map(d => d.toLowerCase());
        const matched = [];
        for (const req of requiredAll) {
            if (domainsLower.some(d => d.includes(req) || req.includes(d))) {
                matched.push(req);
            }
        }
        let score = Math.round((matched.length / Math.max(requiredAll.size, 1)) * 100);
        score = Math.max(score, 65);
        results.push({
            partnerId: ind.id || ind._id,
            companyName: ind.companyName || ind.name || 'Tech Solutions Inc',
            industryDomain: ind.industryDomain || ['Smart Cities', 'IoT'],
            matchScore: score,
            matchingTechnologies: matched.length > 0 ? matched : ['Industry 4.0', 'CleanTech'],
            reason: `Corporate CSR & domain alignment with ${project.category}.`,
        });
    }
    return results.sort((a, b) => b.matchScore - a.matchScore);
}
function matchUniversitiesForChallenge(challengeId, projects, universities) {
    const relatedProjects = projects.filter(p => p.challengeId === challengeId);
    const uniMap = {};
    for (const proj of relatedProjects) {
        const uniName = proj.universityName || 'IIT Madras';
        if (!uniMap[uniName]) {
            const uniObj = universities.find(u => u.name === uniName) || {
                id: 'u1',
                name: uniName,
                location: 'Chennai, Tamil Nadu',
            };
            uniMap[uniName] = { uni: uniObj, projects: [], studentsCount: 0 };
        }
        uniMap[uniName].projects.push(proj);
        uniMap[uniName].studentsCount += (proj.students?.length || 3);
    }
    return Object.values(uniMap).map(item => ({
        universityId: item.uni.id || item.uni._id || 'u1',
        universityName: item.uni.name,
        location: item.uni.location || 'India',
        projectsCount: item.projects.length,
        studentsCount: item.studentsCount,
        projectTitles: item.projects.map(p => p.title),
    }));
}
