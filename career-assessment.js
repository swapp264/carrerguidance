// Enhanced Career Assessment Test System
class CareerAssessmentTest {
    constructor() {
        this.currentSection = 1;
        this.currentQuestion = 0;
        this.responses = {
            skillsInterests: {},
            personalityWorkStyle: {},
            futureGoalsLifestyle: {},
            careerReadinessAction: {}
        };
        this.assessmentData = this.initializeAssessmentData();
        this.careerDatabase = this.initializeCareerDatabase();
    }

    initializeAssessmentData() {
        return {
            section1: {
                title: "Skills & Interests",
                description: "Let's discover your natural strengths and what truly excites you",
                questions: [
                    {
                        id: "technical_skills",
                        type: "multiple_choice",
                        question: "Which technical activities do you enjoy most?",
                        options: [
                            { value: "coding", label: "Programming and software development", weight: { tech: 5, analytical: 4 } },
                            { value: "data_analysis", label: "Working with data and statistics", weight: { analytical: 5, tech: 3 } },
                            { value: "design", label: "UI/UX design and visual creation", weight: { creative: 5, tech: 3 } },
                            { value: "hardware", label: "Building and fixing hardware", weight: { tech: 4, hands_on: 5 } },
                            { value: "research", label: "Scientific research and experimentation", weight: { analytical: 5, research: 5 } },
                            { value: "none", label: "I prefer non-technical activities", weight: { people: 3, communication: 3 } }
                        ],
                        multiple: true
                    },
                    {
                        id: "subject_preferences",
                        type: "ranking",
                        question: "Rank these subjects from most to least interesting (1-6):",
                        options: [
                            { value: "mathematics", label: "Mathematics & Statistics", weight: { analytical: 4, tech: 3 } },
                            { value: "science", label: "Science & Technology", weight: { tech: 4, research: 4 } },
                            { value: "arts", label: "Arts & Literature", weight: { creative: 5, communication: 3 } },
                            { value: "business", label: "Business & Economics", weight: { business: 5, analytical: 3 } },
                            { value: "social", label: "Social Studies & Psychology", weight: { people: 5, communication: 4 } },
                            { value: "languages", label: "Languages & Communication", weight: { communication: 5, people: 3 } }
                        ]
                    }
                ]
            },
            section2: {
                title: "Personality & Work Style",
                description: "Understanding how you prefer to work and interact with others",
                questions: [
                    {
                        id: "work_preference",
                        type: "single_choice",
                        question: "Which type of work energizes you most?",
                        options: [
                            { value: "data_systems", label: "Working with data, systems, and logical processes", weight: { analytical: 5, tech: 4 } },
                            { value: "people_teams", label: "Working with people and managing teams", weight: { people: 5, communication: 4 } },
                            { value: "ideas_innovation", label: "Exploring new ideas and innovations", weight: { creative: 5, research: 4 } },
                            { value: "processes_efficiency", label: "Improving processes and efficiency", weight: { business: 4, analytical: 4 } }
                        ]
                    }
                ]
            },
            section3: {
                title: "Future Goals & Lifestyle Preferences",
                description: "What matters most to you in your future career?",
                questions: [
                    {
                        id: "career_priorities",
                        type: "ranking",
                        question: "Rank these career priorities from most to least important:",
                        options: [
                            { value: "high_salary", label: "High salary and financial security", weight: { business: 4, tech: 3 } },
                            { value: "work_life_balance", label: "Work-life balance and flexibility", weight: { people: 3, creative: 3 } },
                            { value: "social_impact", label: "Making a positive social impact", weight: { people: 5, communication: 4 } },
                            { value: "innovation_creativity", label: "Innovation and creative expression", weight: { creative: 5, tech: 4 } }
                        ]
                    }
                ]
            },
            section4: {
                title: "Career Readiness & Action Plan",
                description: "Assessing your current readiness and identifying next steps",
                questions: [
                    {
                        id: "current_challenges",
                        type: "multiple_choice",
                        question: "What challenges do you face in your career journey?",
                        options: [
                            { value: "technical_skills", label: "Lack of technical skills", weight: { tech: -2, hands_on: -1 } },
                            { value: "career_guidance", label: "Lack of proper career guidance", weight: { people: 2, communication: 2 } },
                            { value: "practical_exposure", label: "Limited practical exposure", weight: { hands_on: -2, business: -1 } },
                            { value: "communication", label: "Communication and soft skills", weight: { communication: -2, people: -1 } }
                        ],
                        multiple: true
                    }
                ]
            }
        };
    }

    initializeCareerDatabase() {
        return {
            "software_engineer": {
                title: "Software Engineer",
                description: "Design, develop, and maintain software applications and systems",
                match_weights: { tech: 5, analytical: 4, hands_on: 3, creative: 2 },
                required_skills: ["Programming", "Problem Solving", "System Design", "Testing", "Version Control"],
                salary_range: { min: 400000, max: 2500000, currency: "INR" },
                growth_rate: "22%",
                demand_forecast: "Very High",
                roadmap: {
                    short_term: ["Learn programming fundamentals", "Build 3-5 projects", "Create GitHub portfolio"],
                    mid_term: ["Master data structures & algorithms", "Learn frameworks", "Get internship"],
                    long_term: ["Specialize in domain", "Lead projects", "Mentor others"]
                }
            },
            "data_scientist": {
                title: "Data Scientist",
                description: "Extract insights from data to drive business decisions",
                match_weights: { analytical: 5, tech: 4, research: 4, business: 3 },
                required_skills: ["Statistics", "Python/R", "Machine Learning", "Data Visualization", "Business Understanding"],
                salary_range: { min: 600000, max: 3000000, currency: "INR" },
                growth_rate: "31%",
                demand_forecast: "Very High",
                roadmap: {
                    short_term: ["Learn Python/R", "Statistics fundamentals", "Work with datasets"],
                    mid_term: ["Master ML algorithms", "Build data projects", "Learn business domain"],
                    long_term: ["Specialize in AI/ML", "Lead data teams", "Drive business strategy"]
                }
            },
            "ux_designer": {
                title: "UX/UI Designer",
                description: "Design user-friendly interfaces and experiences",
                match_weights: { creative: 5, people: 4, tech: 3, communication: 4 },
                required_skills: ["Design Thinking", "Prototyping", "User Research", "Visual Design", "Usability Testing"],
                salary_range: { min: 350000, max: 1800000, currency: "INR" },
                growth_rate: "18%",
                demand_forecast: "High",
                roadmap: {
                    short_term: ["Learn design tools", "Study design principles", "Create first designs"],
                    mid_term: ["Build design portfolio", "Learn user research", "Get design internship"],
                    long_term: ["Specialize in UX/UI", "Lead design teams", "Design strategy"]
                }
            },
            "business_analyst": {
                title: "Business Analyst",
                description: "Bridge business needs with technical solutions",
                match_weights: { business: 5, analytical: 4, communication: 4, people: 3 },
                required_skills: ["Business Process Analysis", "Requirements Gathering", "Data Analysis", "Communication", "Project Management"],
                salary_range: { min: 450000, max: 2000000, currency: "INR" },
                growth_rate: "14%",
                demand_forecast: "High",
                roadmap: {
                    short_term: ["Learn business fundamentals", "Excel/SQL skills", "Communication skills"],
                    mid_term: ["Domain specialization", "Process improvement", "Stakeholder management"],
                    long_term: ["Strategic planning", "Business transformation", "Consulting"]
                }
            }
        };
    }

    // Calculate career match scores
    calculateCareerMatches() {
        const skillWeights = this.calculateSkillWeights();
        const careerScores = {};

        Object.entries(this.careerDatabase).forEach(([careerId, career]) => {
            let score = 0;
            let maxPossibleScore = 0;

            Object.entries(career.match_weights).forEach(([skill, weight]) => {
                const userSkillLevel = skillWeights[skill] || 0;
                score += userSkillLevel * weight;
                maxPossibleScore += 5 * weight;
            });

            careerScores[careerId] = {
                ...career,
                score: score,
                matchPercentage: Math.round((score / maxPossibleScore) * 100),
                reasons: this.generateMatchReasons(career, skillWeights)
            };
        });

        return Object.entries(careerScores)
            .sort(([,a], [,b]) => b.score - a.score)
            .slice(0, 3)
            .map(([id, career]) => ({ id, ...career }));
    }

    calculateSkillWeights() {
        const weights = {
            tech: 0, analytical: 0, creative: 0, people: 0,
            communication: 0, business: 0, research: 0, hands_on: 0
        };

        Object.values(this.responses).forEach(sectionResponses => {
            Object.entries(sectionResponses).forEach(([questionId, response]) => {
                const question = this.findQuestion(questionId);
                if (!question) return;

                if (Array.isArray(response)) {
                    response.forEach(optionValue => {
                        const option = question.options.find(opt => opt.value === optionValue);
                        if (option && option.weight) {
                            Object.entries(option.weight).forEach(([skill, weight]) => {
                                weights[skill] += weight;
                            });
                        }
                    });
                } else {
                    const option = question.options.find(opt => opt.value === response);
                    if (option && option.weight) {
                        Object.entries(option.weight).forEach(([skill, weight]) => {
                            weights[skill] += weight;
                        });
                    }
                }
            });
        });

        // Normalize weights
        const maxWeight = Math.max(...Object.values(weights));
        if (maxWeight > 0) {
            Object.keys(weights).forEach(skill => {
                weights[skill] = (weights[skill] / maxWeight) * 5;
            });
        }

        return weights;
    }

    findQuestion(questionId) {
        for (const section of Object.values(this.assessmentData)) {
            const question = section.questions.find(q => q.id === questionId);
            if (question) return question;
        }
        return null;
    }

    generateMatchReasons(career, skillWeights) {
        const reasons = [];
        const strongSkills = Object.entries(skillWeights)
            .filter(([skill, weight]) => weight >= 3)
            .sort(([,a], [,b]) => b - a);

        strongSkills.forEach(([skill, weight]) => {
            if (career.match_weights[skill] >= 3) {
                reasons.push(`Strong ${skill.replace('_', ' ')} skills align well with this role`);
            }
        });

        return reasons.slice(0, 3);
    }

    generatePersonalizedRoadmap(careerId) {
        const career = this.careerDatabase[careerId];
        if (!career) return null;

        return {
            career: career.title,
            phases: [
                {
                    phase: "Foundation (0-6 months)",
                    goals: career.roadmap.short_term,
                    timeline: "6 months",
                    focus: "Building core skills and knowledge"
                },
                {
                    phase: "Development (6-18 months)",
                    goals: career.roadmap.mid_term,
                    timeline: "12 months",
                    focus: "Gaining practical experience and specialization"
                },
                {
                    phase: "Career Launch (18+ months)",
                    goals: career.roadmap.long_term,
                    timeline: "Ongoing",
                    focus: "Professional growth and leadership"
                }
            ],
            nextSteps: this.generateNextSteps(careerId)
        };
    }

    generateNextSteps(careerId) {
        const career = this.careerDatabase[careerId];
        const steps = [];

        // Add specific next steps based on career
        if (careerId === 'software_engineer') {
            steps.push(
                "Start with Python or JavaScript programming course",
                "Build your first web application",
                "Create a GitHub profile and upload projects",
                "Join coding communities and forums"
            );
        } else if (careerId === 'data_scientist') {
            steps.push(
                "Learn Python and basic statistics",
                "Complete a data analysis project",
                "Take an online machine learning course",
                "Practice with real datasets from Kaggle"
            );
        }

        return steps;
    }

    generateJobMarketInsights(careerId) {
        const career = this.careerDatabase[careerId];
        if (!career) return null;

        return {
            career: career.title,
            salaryRange: `₹${(career.salary_range.min/100000).toFixed(1)}L - ₹${(career.salary_range.max/100000).toFixed(1)}L per annum`,
            growthRate: career.growth_rate,
            demandForecast: career.demand_forecast,
            industryTrends: this.getIndustryTrends(careerId),
            emergingRoles: this.getEmergingRoles(careerId)
        };
    }

    getIndustryTrends(careerId) {
        const trends = {
            software_engineer: ["AI/ML integration", "Cloud computing", "DevOps practices", "Mobile-first development"],
            data_scientist: ["AutoML tools", "Real-time analytics", "Edge computing", "Ethical AI"],
            ux_designer: ["Voice interfaces", "AR/VR design", "Accessibility focus", "Design systems"],
            business_analyst: ["Digital transformation", "Process automation", "Data-driven decisions", "Agile methodologies"]
        };
        return trends[careerId] || [];
    }

    getEmergingRoles(careerId) {
        const roles = {
            software_engineer: ["AI Engineer", "DevOps Engineer", "Cloud Architect", "Full-stack Developer"],
            data_scientist: ["ML Engineer", "Data Engineer", "AI Product Manager", "Analytics Consultant"],
            ux_designer: ["UX Researcher", "Service Designer", "Design System Manager", "VR/AR Designer"],
            business_analyst: ["Digital Business Analyst", "Process Improvement Specialist", "Product Owner", "Change Manager"]
        };
        return roles[careerId] || [];
    }

    // Save response for a question
    saveResponse(sectionKey, questionId, response) {
        this.responses[sectionKey][questionId] = response;
    }

    // Get complete assessment results
    getAssessmentResults() {
        const topCareers = this.calculateCareerMatches();
        const skillWeights = this.calculateSkillWeights();
        
        return {
            topCareers: topCareers,
            skillProfile: skillWeights,
            roadmaps: topCareers.map(career => this.generatePersonalizedRoadmap(career.id)),
            marketInsights: topCareers.map(career => this.generateJobMarketInsights(career.id)),
            recommendations: this.generateRecommendations(topCareers)
        };
    }

    generateRecommendations(topCareers) {
        const recommendations = [];
        
        topCareers.forEach((career, index) => {
            recommendations.push({
                priority: index + 1,
                career: career.title,
                action: `Focus on ${career.required_skills.slice(0, 2).join(' and ')} to get started`,
                timeframe: "Next 3-6 months",
                resources: this.getRecommendedResources(career.id)
            });
        });

        return recommendations;
    }

    getRecommendedResources(careerId) {
        const resources = {
            software_engineer: [
                "FreeCodeCamp for web development",
                "LeetCode for coding practice",
                "GitHub for project hosting",
                "Stack Overflow community"
            ],
            data_scientist: [
                "Coursera Machine Learning course",
                "Kaggle for datasets and competitions",
                "Python for Data Science handbook",
                "Towards Data Science blog"
            ],
            ux_designer: [
                "Figma for design tools",
                "Nielsen Norman Group articles",
                "Dribbble for inspiration",
                "Google UX Design course"
            ],
            business_analyst: [
                "Coursera Business Analysis course",
                "LinkedIn Learning for Excel/SQL",
                "IIBA certification preparation",
                "Harvard Business Review articles"
            ]
        };
        return resources[careerId] || [];
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerAssessmentTest;
} else {
    window.CareerAssessmentTest = CareerAssessmentTest;
}
