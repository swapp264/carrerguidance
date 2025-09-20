// AI Career Advisor Module
class AICareerAdvisor {
    constructor() {
        this.studentProfile = null;
        this.careerDatabase = [];
        this.skillsDatabase = this.initializeSkillsDatabase();
        this.industryTrends = this.initializeIndustryTrends();
    }

    // Initialize comprehensive skills database
    initializeSkillsDatabase() {
        return {
            technical: {
                'Programming': ['Python', 'Java', 'JavaScript', 'C++', 'SQL'],
                'Data Science': ['Statistics', 'Machine Learning', 'Data Visualization', 'Pandas', 'NumPy'],
                'Web Development': ['React', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs'],
                'AI/ML': ['TensorFlow', 'PyTorch', 'Neural Networks', 'Deep Learning', 'NLP'],
                'Cloud Computing': ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes']
            },
            soft: {
                'Communication': ['Public Speaking', 'Written Communication', 'Presentation Skills'],
                'Leadership': ['Team Management', 'Decision Making', 'Conflict Resolution'],
                'Problem Solving': ['Critical Thinking', 'Analytical Skills', 'Creative Thinking']
            }
        };
    }

    // Initialize industry trends
    initializeIndustryTrends() {
        return {
            'Technology': {
                growth: '35%',
                demand: 'Very High',
                futureProspects: 'Excellent',
                emergingRoles: ['AI Engineer', 'Cloud Architect', 'Data Scientist'],
                salaryTrend: 'Increasing'
            },
            'Healthcare': {
                growth: '28%',
                demand: 'High',
                futureProspects: 'Excellent',
                emergingRoles: ['Telemedicine Specialist', 'Health Data Analyst'],
                salaryTrend: 'Stable'
            },
            'Finance': {
                growth: '15%',
                demand: 'Medium',
                futureProspects: 'Good',
                emergingRoles: ['FinTech Specialist', 'Blockchain Developer'],
                salaryTrend: 'Stable'
            }
        };
    }

    // Main analysis function
    async analyzeStudentProfile(profile) {
        this.studentProfile = profile;
        
        const recommendations = await this.generateCareerRecommendations();
        const skillGapAnalysis = this.performSkillGapAnalysis(recommendations);
        const personalizedRoadmap = this.createPersonalizedRoadmap(recommendations[0]);
        const marketInsights = this.getJobMarketInsights(recommendations);

        return {
            careerRecommendations: recommendations,
            skillGapAnalysis: skillGapAnalysis,
            personalizedRoadmap: personalizedRoadmap,
            marketInsights: marketInsights
        };
    }

    // Generate career recommendations
    async generateCareerRecommendations() {
        const { skills, interests, education } = this.studentProfile;
        
        // Load career database
        if (this.careerDatabase.length === 0) {
            await this.loadCareerDatabase();
        }

        const scoredCareers = this.careerDatabase.map(career => {
            let score = 0;
            let matchReasons = [];

            // Skills matching (40% weight)
            const skillMatch = this.calculateSkillMatch(skills, career.skills);
            score += skillMatch.score * 0.4;
            if (skillMatch.matches.length > 0) {
                matchReasons.push(`${skillMatch.matches.length} matching skills`);
            }

            // Interest matching (30% weight)
            const interestMatch = this.calculateInterestMatch(interests, career);
            score += interestMatch.score * 0.3;
            if (interestMatch.matches.length > 0) {
                matchReasons.push('Aligns with your interests');
            }

            // Education compatibility (20% weight)
            const educationMatch = this.calculateEducationMatch(education, career.educationLevel);
            score += educationMatch * 0.2;

            // Future demand (10% weight)
            const demandScore = this.calculateDemandScore(career.title);
            score += demandScore * 0.1;
            if (demandScore > 0.7) {
                matchReasons.push('High future demand');
            }

            return {
                ...career,
                matchScore: Math.round(score * 100),
                matchReasons: matchReasons
            };
        });

        return scoredCareers.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
    }

    // Calculate skill matching
    calculateSkillMatch(studentSkills, careerSkills) {
        const matches = studentSkills.filter(skill => 
            careerSkills.some(careerSkill => 
                careerSkill.toLowerCase().includes(skill.toLowerCase()) ||
                skill.toLowerCase().includes(careerSkill.toLowerCase())
            )
        );
        
        const score = matches.length / Math.max(careerSkills.length, 1);
        return { score: Math.min(score, 1), matches };
    }

    // Calculate interest matching
    calculateInterestMatch(studentInterests, career) {
        const careerText = `${career.title} ${career.description}`.toLowerCase();
        const matches = studentInterests.filter(interest =>
            careerText.includes(interest.toLowerCase())
        );
        
        const score = matches.length / Math.max(studentInterests.length, 1);
        return { score: Math.min(score, 1), matches };
    }

    // Calculate education compatibility
    calculateEducationMatch(studentEducation, requiredEducation) {
        const levels = { '10th': 1, '12th': 2, 'Graduation': 3 };
        const studentLevel = levels[studentEducation] || 0;
        const requiredLevel = levels[requiredEducation] || 0;
        return studentLevel >= requiredLevel ? 1 : 0.5;
    }

    // Calculate demand score
    calculateDemandScore(careerTitle) {
        const industry = this.mapCareerToIndustry(careerTitle);
        const trends = this.industryTrends[industry];
        if (!trends) return 0.5;
        
        const demandMap = { 'Very High': 1, 'High': 0.8, 'Medium': 0.6, 'Low': 0.4 };
        return demandMap[trends.demand] || 0.5;
    }

    // Map career to industry
    mapCareerToIndustry(careerTitle) {
        const industryMap = {
            'Engineering': 'Technology',
            'Medical': 'Healthcare',
            'Commerce': 'Finance',
            'Software': 'Technology',
            'Data': 'Technology'
        };
        
        for (const [key, industry] of Object.entries(industryMap)) {
            if (careerTitle.toLowerCase().includes(key.toLowerCase())) {
                return industry;
            }
        }
        return 'Technology';
    }

    // Perform skill gap analysis
    performSkillGapAnalysis(recommendations) {
        const topCareer = recommendations[0];
        const studentSkills = this.studentProfile.skills || [];
        const requiredSkills = topCareer.skills || [];

        const existingSkills = requiredSkills.filter(skill =>
            studentSkills.some(studentSkill =>
                studentSkill.toLowerCase().includes(skill.toLowerCase())
            )
        );

        const missingSkills = requiredSkills.filter(skill =>
            !existingSkills.includes(skill)
        );

        return {
            careerTitle: topCareer.title,
            existingSkills: existingSkills,
            missingSkills: missingSkills,
            prioritySkills: missingSkills.slice(0, 3),
            learningPath: this.createLearningPath(missingSkills)
        };
    }

    // Create learning path
    createLearningPath(missingSkills) {
        return missingSkills.map(skill => ({
            skill: skill,
            priority: this.getSkillPriority(skill),
            estimatedTime: this.getEstimatedTime(skill),
            resources: this.getResources(skill)
        }));
    }

    // Get skill priority
    getSkillPriority(skill) {
        const highPriority = ['Python', 'Communication', 'Problem Solving'];
        return highPriority.some(p => skill.toLowerCase().includes(p.toLowerCase())) ? 'High' : 'Medium';
    }

    // Get estimated learning time
    getEstimatedTime(skill) {
        const timeMap = {
            'Programming': '3-6 months',
            'Communication': '2-4 weeks',
            'Data': '2-4 months'
        };
        
        for (const [key, time] of Object.entries(timeMap)) {
            if (skill.toLowerCase().includes(key.toLowerCase())) {
                return time;
            }
        }
        return '1-3 months';
    }

    // Get learning resources
    getResources(skill) {
        return [
            { name: `${skill} Course`, provider: 'Coursera', cost: 'Free' },
            { name: `${skill} Tutorial`, provider: 'YouTube', cost: 'Free' },
            { name: `${skill} Practice`, provider: 'Online Platform', cost: 'Free' }
        ];
    }

    // Create personalized roadmap
    createPersonalizedRoadmap(topCareer) {
        return {
            careerTitle: topCareer.title,
            totalDuration: '2-4 years',
            phases: [
                {
                    name: 'Foundation (0-6 months)',
                    goals: ['Build basic skills', 'Complete courses', 'Start projects'],
                    milestones: ['Complete 2-3 courses', 'Build first project', 'Join communities']
                },
                {
                    name: 'Development (6-18 months)',
                    goals: ['Advanced skills', 'Gain experience', 'Build portfolio'],
                    milestones: ['Advanced certification', 'Internship', '3-5 projects']
                },
                {
                    name: 'Career Launch (18+ months)',
                    goals: ['Job ready', 'Professional network', 'Specialization'],
                    milestones: ['Full-time role', 'Industry connections', 'Expertise area']
                }
            ]
        };
    }

    // Get job market insights
    getJobMarketInsights(recommendations) {
        return recommendations.map(career => {
            const industry = this.mapCareerToIndustry(career.title);
            const trends = this.industryTrends[industry] || {};
            
            return {
                careerTitle: career.title,
                industryGrowth: trends.growth || '15%',
                demandLevel: trends.demand || 'Medium',
                salaryRange: career.salary,
                futureProspects: trends.futureProspects || 'Good',
                emergingRoles: trends.emergingRoles || []
            };
        });
    }

    // Load career database
    async loadCareerDatabase() {
        try {
            const response = await fetch('/api/careers');
            if (response.ok) {
                this.careerDatabase = await response.json();
            }
        } catch (error) {
            console.error('Failed to load careers:', error);
            this.careerDatabase = this.getSampleData();
        }
    }

    // Sample data fallback
    getSampleData() {
        return [
            {
                title: "Software Engineer",
                description: "Design and develop software applications",
                educationLevel: "12th",
                skills: ["Programming", "Problem Solving", "Algorithms"],
                salary: "₹8-25 LPA"
            },
            {
                title: "Data Scientist",
                description: "Analyze data to help make business decisions",
                educationLevel: "12th",
                skills: ["Python", "Statistics", "Machine Learning"],
                salary: "₹10-30 LPA"
            }
        ];
    }

    // Format response for display
    formatResponse(analysisResult) {
        const { careerRecommendations, skillGapAnalysis, personalizedRoadmap, marketInsights } = analysisResult;
        
        let response = `## 🎯 **Top Career Recommendations**\n\n`;
        
        careerRecommendations.forEach((career, index) => {
            response += `**${index + 1}. ${career.title}** (${career.matchScore}% match)\n`;
            response += `*Why it fits:* ${career.matchReasons.join(', ')}\n`;
            response += `*Salary:* ${career.salary}\n\n`;
        });

        response += `## 📊 **Skill Gap Analysis**\n\n`;
        response += `**Target Career:** ${skillGapAnalysis.careerTitle}\n`;
        response += `**You have:** ${skillGapAnalysis.existingSkills.join(', ')}\n`;
        response += `**Need to learn:** ${skillGapAnalysis.missingSkills.join(', ')}\n\n`;

        response += `## 🛣️ **Your Roadmap**\n\n`;
        personalizedRoadmap.phases.forEach(phase => {
            response += `**${phase.name}**\n`;
            response += `Goals: ${phase.goals.join(', ')}\n`;
            response += `Milestones: ${phase.milestones.join(', ')}\n\n`;
        });

        response += `## 📈 **Market Insights**\n\n`;
        const topInsight = marketInsights[0];
        response += `**Industry Growth:** ${topInsight.industryGrowth}\n`;
        response += `**Demand Level:** ${topInsight.demandLevel}\n`;
        response += `**Future Prospects:** ${topInsight.futureProspects}\n`;

        return response;
    }
}

// Global instance
window.aiAdvisor = new AICareerAdvisor();
