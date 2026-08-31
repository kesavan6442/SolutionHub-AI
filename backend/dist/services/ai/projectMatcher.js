"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.matchProjectsForChallenge = matchProjectsForChallenge;
function matchProjectsForChallenge(challenge, projects) {
    const challengeSkills = new Set([
        ...(challenge.requiredSkills || []),
        ...(challenge.technologies || []),
        challenge.category || '',
    ].map(s => s.toLowerCase()));
    const defaultProjects = [
        {
            projectTitle: 'Smart IoT Water Monitoring Platform',
            matchScore: 94,
            matchingSkills: ['IoT', 'ESP32', 'React', 'Sensors'],
            university: 'IIT Madras',
            reason: 'Direct match for automated water monitoring and sensor integration.',
        },
        {
            projectTitle: 'Community Telemetry & Alert System',
            matchScore: 82,
            matchingSkills: ['Cloud', 'Mobile App', 'Python'],
            university: 'BITS Pilani',
            reason: 'High technology alignment in real-time notification systems.',
        },
        {
            projectTitle: 'Solar-Powered Civic Automation Unit',
            matchScore: 76,
            matchingSkills: ['Embedded Systems', 'IoT'],
            university: 'NIT Trichy',
            reason: 'Relevant hardware architecture suitable for low-power operation.',
        },
    ];
    if (!projects || projects.length === 0) {
        return defaultProjects;
    }
    const results = projects.map(proj => {
        const projSkills = proj.skills || [];
        const matched = [];
        let score = 50;
        for (const skill of projSkills) {
            if (challengeSkills.has(skill.toLowerCase())) {
                matched.push(skill);
                score += 15;
            }
        }
        if (proj.title.toLowerCase().includes(challenge.category?.toLowerCase() || '')) {
            score += 20;
        }
        const finalScore = Math.min(98, Math.max(40, score));
        return {
            projectId: proj.id,
            projectTitle: proj.title,
            matchScore: finalScore,
            matchingSkills: matched.length > 0 ? matched : (projSkills.slice(0, 3)),
            university: proj.university || 'IIT Madras',
            reason: `Matched based on skill alignment (${matched.length} overlapping domains).`,
        };
    });
    return results.sort((a, b) => b.matchScore - a.matchScore);
}
