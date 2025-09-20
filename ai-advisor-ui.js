// AI Career Advisor UI Component
class AICareerAdvisorUI {
    constructor() {
        this.advisor = window.aiAdvisor;
        this.currentStep = 1;
        this.studentProfile = {};
        this.analysisResult = null;
        this.initializeUI();
    }

    initializeUI() {
        // Check if already initialized
        if (document.getElementById('ai-advisor')) {
            console.log('AI Advisor already exists, setting up listeners only');
            this.setupEventListeners();
            return;
        }
        
        this.createAdvisorSection();
        // Wait for DOM to be ready before setting up event listeners
        setTimeout(() => {
            this.setupEventListeners();
        }, 100);
    }

    createAdvisorSection() {
        const advisorHTML = `
            <section id="ai-advisor" class="ai-advisor">
                <div class="container">
                    <div class="advisor-header">
                        <h2><i class="fas fa-robot"></i> AI Career Advisor</h2>
                        <p class="section-subtitle">Get personalized career recommendations based on your skills, interests, and goals</p>
                    </div>

                    <!-- Profile Input Form -->
                    <div id="profileForm" class="profile-form">
                        <div class="form-progress">
                            <div class="progress-steps">
                                <div class="step active" data-step="1">
                                    <span class="step-number">1</span>
                                    <span class="step-label">Basic Info</span>
                                </div>
                                <div class="step" data-step="2">
                                    <span class="step-number">2</span>
                                    <span class="step-label">Skills</span>
                                </div>
                                <div class="step" data-step="3">
                                    <span class="step-number">3</span>
                                    <span class="step-label">Interests</span>
                                </div>
                                <div class="step" data-step="4">
                                    <span class="step-number">4</span>
                                    <span class="step-label">Goals</span>
                                </div>
                            </div>
                        </div>

                        <!-- Step 1: Basic Information -->
                        <div class="form-step active" data-step="1">
                            <h3>Tell us about yourself</h3>
                            <div class="form-group">
                                <label for="studentName">Name</label>
                                <input type="text" id="studentName" placeholder="Your full name">
                            </div>
                            <div class="form-group">
                                <label for="currentEducation">Current Education Level</label>
                                <select id="currentEducation">
                                    <option value="">Select your current level</option>
                                    <option value="10th">10th Standard</option>
                                    <option value="12th">12th Standard</option>
                                    <option value="Graduation">Graduation</option>
                                    <option value="Post Graduation">Post Graduation</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="academicPerformance">Academic Performance</label>
                                <select id="academicPerformance">
                                    <option value="">Select performance level</option>
                                    <option value="Excellent">Excellent (90%+)</option>
                                    <option value="Good">Good (75-89%)</option>
                                    <option value="Average">Average (60-74%)</option>
                                    <option value="Below Average">Below Average (<60%)</option>
                                </select>
                            </div>
                        </div>

                        <!-- Step 2: Skills -->
                        <div class="form-step" data-step="2">
                            <h3>What are your current skills?</h3>
                            <p class="step-description">Select all skills you currently have or are learning</p>
                            
                            <div class="skills-categories">
                                <div class="skill-category">
                                    <h4>Technical Skills</h4>
                                    <div class="skills-grid">
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Programming">
                                            <span>Programming</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Web Development">
                                            <span>Web Development</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Data Analysis">
                                            <span>Data Analysis</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Database Management">
                                            <span>Database Management</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Digital Marketing">
                                            <span>Digital Marketing</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Graphic Design">
                                            <span>Graphic Design</span>
                                        </label>
                                    </div>
                                </div>

                                <div class="skill-category">
                                    <h4>Soft Skills</h4>
                                    <div class="skills-grid">
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Communication">
                                            <span>Communication</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Leadership">
                                            <span>Leadership</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Problem Solving">
                                            <span>Problem Solving</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Teamwork">
                                            <span>Teamwork</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Time Management">
                                            <span>Time Management</span>
                                        </label>
                                        <label class="skill-item">
                                            <input type="checkbox" name="skills" value="Critical Thinking">
                                            <span>Critical Thinking</span>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="additionalSkills">Additional Skills (comma-separated)</label>
                                <input type="text" id="additionalSkills" placeholder="e.g., Photography, Music, Sports">
                            </div>
                        </div>

                        <!-- Step 3: Interests -->
                        <div class="form-step" data-step="3">
                            <h3>What interests you?</h3>
                            <p class="step-description">Select areas that genuinely interest you</p>
                            
                            <div class="interests-grid">
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Technology">
                                    <span><i class="fas fa-laptop-code"></i>Technology</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Healthcare">
                                    <span><i class="fas fa-heartbeat"></i>Healthcare</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Business">
                                    <span><i class="fas fa-briefcase"></i>Business</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Creative Arts">
                                    <span><i class="fas fa-palette"></i>Creative Arts</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Science">
                                    <span><i class="fas fa-flask"></i>Science</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Education">
                                    <span><i class="fas fa-graduation-cap"></i>Education</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Social Work">
                                    <span><i class="fas fa-hands-helping"></i>Social Work</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Sports">
                                    <span><i class="fas fa-running"></i>Sports</span>
                                </label>
                                <label class="interest-item">
                                    <input type="checkbox" name="interests" value="Environment">
                                    <span><i class="fas fa-leaf"></i>Environment</span>
                                </label>
                            </div>

                            <div class="form-group">
                                <label for="additionalInterests">Other Interests</label>
                                <textarea id="additionalInterests" placeholder="Describe any other interests or hobbies"></textarea>
                            </div>
                        </div>

                        <!-- Step 4: Goals -->
                        <div class="form-step" data-step="4">
                            <h3>What are your career goals?</h3>
                            
                            <div class="form-group">
                                <label for="careerGoals">Primary Career Goal</label>
                                <textarea id="careerGoals" placeholder="What do you want to achieve in your career?"></textarea>
                            </div>

                            <div class="form-group">
                                <label for="workEnvironment">Preferred Work Environment</label>
                                <select id="workEnvironment">
                                    <option value="">Select preference</option>
                                    <option value="Office">Traditional Office</option>
                                    <option value="Remote">Remote Work</option>
                                    <option value="Hybrid">Hybrid (Office + Remote)</option>
                                    <option value="Fieldwork">Fieldwork/Travel</option>
                                    <option value="Startup">Startup Environment</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="salaryExpectation">Salary Expectations</label>
                                <select id="salaryExpectation">
                                    <option value="">Select range</option>
                                    <option value="2-5 LPA">₹2-5 LPA</option>
                                    <option value="5-10 LPA">₹5-10 LPA</option>
                                    <option value="10-20 LPA">₹10-20 LPA</option>
                                    <option value="20+ LPA">₹20+ LPA</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="timeframe">Career Timeline</label>
                                <select id="timeframe">
                                    <option value="">Select timeframe</option>
                                    <option value="1-2 years">1-2 years</option>
                                    <option value="3-5 years">3-5 years</option>
                                    <option value="5+ years">5+ years</option>
                                </select>
                            </div>
                        </div>

                        <!-- Navigation Buttons -->
                        <div class="form-navigation">
                            <button type="button" id="prevBtn" class="btn btn-secondary" style="display: none;" onclick="window.aiAdvisorUI.prevStep()">
                                <i class="fas fa-arrow-left"></i> Previous
                            </button>
                            <button type="button" id="nextBtn" class="btn btn-primary" onclick="window.aiAdvisorUI.nextStep()">
                                Next <i class="fas fa-arrow-right"></i>
                            </button>
                            <button type="button" id="analyzeBtn" class="btn btn-success" style="display: none;" onclick="window.aiAdvisorUI.analyzeProfile()">
                                <i class="fas fa-brain"></i> Get AI Analysis
                            </button>
                        </div>
                    </div>

                    <!-- Analysis Results -->
                    <div id="analysisResults" class="analysis-results" style="display: none;">
                        <div class="results-header">
                            <h3><i class="fas fa-chart-line"></i> Your Personalized Career Analysis</h3>
                            <button class="btn btn-outline" onclick="this.parentElement.parentElement.style.display='none'; document.getElementById('profileForm').style.display='block';">
                                <i class="fas fa-edit"></i> Edit Profile
                            </button>
                        </div>
                        
                        <div class="results-content">
                            <!-- Career Recommendations -->
                            <div class="result-section">
                                <h4><i class="fas fa-star"></i> Top Career Recommendations</h4>
                                <div id="careerRecommendations" class="recommendations-grid">
                                    <!-- Recommendations will be populated here -->
                                </div>
                            </div>

                            <!-- Skill Gap Analysis -->
                            <div class="result-section">
                                <h4><i class="fas fa-chart-bar"></i> Skill Gap Analysis</h4>
                                <div id="skillGapAnalysis" class="skill-analysis">
                                    <!-- Skill gap analysis will be populated here -->
                                </div>
                            </div>

                            <!-- Personalized Roadmap -->
                            <div class="result-section">
                                <h4><i class="fas fa-road"></i> Your Career Roadmap</h4>
                                <div id="personalizedRoadmap" class="roadmap-timeline">
                                    <!-- Roadmap will be populated here -->
                                </div>
                            </div>

                            <!-- Market Insights -->
                            <div class="result-section">
                                <h4><i class="fas fa-chart-line"></i> Job Market Insights</h4>
                                <div id="marketInsights" class="market-data">
                                    <!-- Market insights will be populated here -->
                                </div>
                            </div>
                        </div>

                        <div class="results-actions">
                            <button class="btn btn-primary" onclick="aiAdvisorUI.downloadReport()">
                                <i class="fas fa-download"></i> Download Report
                            </button>
                            <button class="btn btn-secondary" onclick="aiAdvisorUI.shareResults()">
                                <i class="fas fa-share"></i> Share Results
                            </button>
                            <button class="btn btn-outline" onclick="aiAdvisorUI.saveProfile()">
                                <i class="fas fa-save"></i> Save Profile
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        `;

        // Insert the AI Advisor section after the assessment section
        const assessmentSection = document.getElementById('assessment');
        if (assessmentSection) {
            assessmentSection.insertAdjacentHTML('afterend', advisorHTML);
            console.log('AI Advisor section inserted after assessment');
        } else {
            // Fallback: append to main content
            const mainContent = document.querySelector('.main-content');
            if (mainContent) {
                mainContent.insertAdjacentHTML('beforeend', advisorHTML);
                console.log('AI Advisor section inserted at end of main content');
            } else {
                console.error('Could not find insertion point for AI Advisor');
            }
        }
    }

    setupEventListeners() {
        // Navigation buttons - use more robust selectors
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const analyzeBtn = document.getElementById('analyzeBtn');

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('Next button clicked, current step:', this.currentStep);
                this.nextStep();
            });
        } else {
            console.error('Next button not found');
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.prevStep();
            });
        }

        if (analyzeBtn) {
            analyzeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.analyzeProfile();
            });
        }

        // Add to navigation menu
        this.addToNavigation();
    }

    addToNavigation() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            const aiAdvisorLink = document.createElement('a');
            aiAdvisorLink.href = '#ai-advisor';
            aiAdvisorLink.className = 'nav-link';
            aiAdvisorLink.textContent = 'AI Advisor';
            
            // Insert before the About link
            const aboutLink = navMenu.querySelector('a[href="#about"]');
            if (aboutLink) {
                navMenu.insertBefore(aiAdvisorLink, aboutLink);
            } else {
                navMenu.appendChild(aiAdvisorLink);
            }
        }
    }

    nextStep() {
        console.log('nextStep called, current step:', this.currentStep);
        
        // Validate current step before proceeding
        if (!this.validateCurrentStep()) {
            console.log('Validation failed for current step');
            return;
        }
        
        if (this.currentStep < 4) {
            this.hideStep(this.currentStep);
            this.currentStep++;
            this.showStep(this.currentStep);
            this.updateNavigation();
            console.log('Moved to step:', this.currentStep);
        } else {
            console.log('Already at last step');
        }
    }

    validateCurrentStep() {
        // Basic validation - can be expanded later
        switch(this.currentStep) {
            case 1:
                const name = document.getElementById('studentName')?.value;
                const education = document.getElementById('currentEducation')?.value;
                if (!name || !education) {
                    this.showMessage('Please fill in your name and education level', 'error');
                    return false;
                }
                break;
            case 2:
                const selectedSkills = document.querySelectorAll('input[name="skills"]:checked');
                if (selectedSkills.length === 0) {
                    this.showMessage('Please select at least one skill', 'error');
                    return false;
                }
                break;
            case 3:
                const selectedInterests = document.querySelectorAll('input[name="interests"]:checked');
                if (selectedInterests.length === 0) {
                    this.showMessage('Please select at least one interest', 'error');
                    return false;
                }
                break;
        }
        return true;
    }

    prevStep() {
        if (this.currentStep > 1) {
            this.hideStep(this.currentStep);
            this.currentStep--;
            this.showStep(this.currentStep);
            this.updateNavigation();
        }
    }

    hideStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const progressStep = document.querySelector(`.step[data-step="${step}"]`);
        
        console.log('Hiding step:', step, 'Element found:', !!stepElement);
        if (stepElement) {
            stepElement.classList.remove('active');
            stepElement.style.display = 'none';
        }
        if (progressStep) progressStep.classList.remove('active');
    }

    showStep(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const progressStep = document.querySelector(`.step[data-step="${step}"]`);
        
        console.log('Showing step:', step, 'Element found:', !!stepElement);
        if (stepElement) {
            stepElement.classList.add('active');
            stepElement.style.display = 'block';
        }
        if (progressStep) progressStep.classList.add('active');
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const analyzeBtn = document.getElementById('analyzeBtn');

        if (prevBtn) prevBtn.style.display = this.currentStep > 1 ? 'inline-block' : 'none';
        if (nextBtn) nextBtn.style.display = this.currentStep < 4 ? 'inline-block' : 'none';
        if (analyzeBtn) analyzeBtn.style.display = this.currentStep === 4 ? 'inline-block' : 'none';
    }

    collectProfileData() {
        // Basic Information
        this.studentProfile.name = document.getElementById('studentName')?.value || '';
        this.studentProfile.education = document.getElementById('currentEducation')?.value || '';
        this.studentProfile.performance = document.getElementById('academicPerformance')?.value || '';

        // Skills
        const selectedSkills = Array.from(document.querySelectorAll('input[name="skills"]:checked'))
            .map(input => input.value);
        const additionalSkills = document.getElementById('additionalSkills')?.value
            .split(',').map(skill => skill.trim()).filter(skill => skill) || [];
        this.studentProfile.skills = [...selectedSkills, ...additionalSkills];

        // Interests
        const selectedInterests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
            .map(input => input.value);
        const additionalInterests = document.getElementById('additionalInterests')?.value || '';
        this.studentProfile.interests = [...selectedInterests];
        if (additionalInterests) {
            this.studentProfile.interests.push(additionalInterests);
        }

        // Goals
        this.studentProfile.goals = document.getElementById('careerGoals')?.value || '';
        this.studentProfile.workEnvironment = document.getElementById('workEnvironment')?.value || '';
        this.studentProfile.salaryExpectation = document.getElementById('salaryExpectation')?.value || '';
        this.studentProfile.timeframe = document.getElementById('timeframe')?.value || '';

        return this.studentProfile;
    }

    async analyzeProfile() {
        const analyzeBtn = document.getElementById('analyzeBtn');
        const originalText = analyzeBtn.textContent;
        
        try {
            // Show loading state
            analyzeBtn.disabled = true;
            analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';

            // Collect profile data
            const profile = this.collectProfileData();

            // Validate required fields
            if (!profile.education || profile.skills.length === 0 || profile.interests.length === 0) {
                throw new Error('Please fill in all required fields');
            }

            // Perform AI analysis
            this.analysisResult = await this.advisor.analyzeStudentProfile(profile);

            // Display results
            this.displayResults();

            // Hide form and show results
            document.getElementById('profileForm').style.display = 'none';
            document.getElementById('analysisResults').style.display = 'block';

            // Scroll to results
            document.getElementById('analysisResults').scrollIntoView({ behavior: 'smooth' });

        } catch (error) {
            console.error('Analysis error:', error);
            this.showMessage(error.message || 'Analysis failed. Please try again.', 'error');
        } finally {
            // Reset button state
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = originalText;
        }
    }

    displayResults() {
        if (!this.analysisResult) return;

        this.displayCareerRecommendations();
        this.displaySkillGapAnalysis();
        this.displayPersonalizedRoadmap();
        this.displayMarketInsights();
    }

    displayCareerRecommendations() {
        const container = document.getElementById('careerRecommendations');
        if (!container) return;

        const recommendations = this.analysisResult.careerRecommendations;
        
        container.innerHTML = recommendations.map((career, index) => `
            <div class="recommendation-card">
                <div class="recommendation-header">
                    <div class="rank">#${index + 1}</div>
                    <div class="match-score">${career.matchScore}% Match</div>
                </div>
                <h5>${career.title}</h5>
                <p class="career-description">${career.description.substring(0, 150)}...</p>
                <div class="match-reasons">
                    <strong>Why it fits:</strong>
                    <ul>
                        ${career.matchReasons.map(reason => `<li>${reason}</li>`).join('')}
                    </ul>
                </div>
                <div class="career-details">
                    <div class="detail-item">
                        <i class="fas fa-money-bill-wave"></i>
                        <span>${career.salary}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <span>After ${career.educationLevel}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    displaySkillGapAnalysis() {
        const container = document.getElementById('skillGapAnalysis');
        if (!container) return;

        const analysis = this.analysisResult.skillGapAnalysis;
        
        container.innerHTML = `
            <div class="skill-gap-content">
                <div class="target-career">
                    <h5>Target Career: ${analysis.careerTitle}</h5>
                </div>
                
                <div class="skills-comparison">
                    <div class="existing-skills">
                        <h6><i class="fas fa-check-circle text-success"></i> Skills You Have</h6>
                        <div class="skills-list">
                            ${analysis.existingSkills.map(skill => `<span class="skill-tag existing">${skill}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="missing-skills">
                        <h6><i class="fas fa-exclamation-circle text-warning"></i> Skills to Develop</h6>
                        <div class="skills-list">
                            ${analysis.missingSkills.map(skill => `<span class="skill-tag missing">${skill}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="priority-skills">
                    <h6><i class="fas fa-star text-primary"></i> Priority Skills</h6>
                    <div class="priority-list">
                        ${analysis.prioritySkills.map(skill => `
                            <div class="priority-skill">
                                <span class="skill-name">${skill}</span>
                                <span class="skill-priority high">High Priority</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    displayPersonalizedRoadmap() {
        const container = document.getElementById('personalizedRoadmap');
        if (!container) return;

        const roadmap = this.analysisResult.personalizedRoadmap;
        
        container.innerHTML = `
            <div class="roadmap-content">
                <div class="roadmap-header">
                    <h5>${roadmap.careerTitle} Career Path</h5>
                    <span class="total-duration">Total Duration: ${roadmap.totalDuration}</span>
                </div>
                
                <div class="roadmap-phases">
                    ${roadmap.phases.map((phase, index) => `
                        <div class="phase-card">
                            <div class="phase-number">${index + 1}</div>
                            <div class="phase-content">
                                <h6>${phase.name}</h6>
                                <div class="phase-goals">
                                    <strong>Goals:</strong>
                                    <ul>
                                        ${phase.goals.map(goal => `<li>${goal}</li>`).join('')}
                                    </ul>
                                </div>
                                <div class="phase-milestones">
                                    <strong>Key Milestones:</strong>
                                    <ul>
                                        ${phase.milestones.map(milestone => `<li>${milestone}</li>`).join('')}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    displayMarketInsights() {
        const container = document.getElementById('marketInsights');
        if (!container) return;

        const insights = this.analysisResult.marketInsights;
        
        container.innerHTML = `
            <div class="market-insights-content">
                ${insights.map(insight => `
                    <div class="insight-card">
                        <h6>${insight.careerTitle}</h6>
                        <div class="insight-metrics">
                            <div class="metric">
                                <div class="metric-label">Industry Growth</div>
                                <div class="metric-value growth">${insight.industryGrowth}</div>
                            </div>
                            <div class="metric">
                                <div class="metric-label">Demand Level</div>
                                <div class="metric-value demand-${insight.demandLevel.toLowerCase().replace(' ', '-')}">${insight.demandLevel}</div>
                            </div>
                            <div class="metric">
                                <div class="metric-label">Salary Range</div>
                                <div class="metric-value salary">${insight.salaryRange}</div>
                            </div>
                            <div class="metric">
                                <div class="metric-label">Future Prospects</div>
                                <div class="metric-value prospects">${insight.futureProspects}</div>
                            </div>
                        </div>
                        
                        ${insight.emergingRoles.length > 0 ? `
                            <div class="emerging-roles">
                                <strong>Emerging Opportunities:</strong>
                                <div class="roles-list">
                                    ${insight.emergingRoles.map(role => `<span class="role-tag">${role}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }

    downloadReport() {
        if (!this.analysisResult) return;

        const reportContent = this.advisor.formatResponse(this.analysisResult);
        const blob = new Blob([reportContent], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `career-analysis-${this.studentProfile.name || 'report'}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showMessage('Report downloaded successfully!', 'success');
    }

    shareResults() {
        if (!this.analysisResult) return;

        const shareData = {
            title: 'My Career Analysis Report',
            text: `I just got my personalized career recommendations! Top match: ${this.analysisResult.careerRecommendations[0].title}`,
            url: window.location.href
        };

        if (navigator.share) {
            navigator.share(shareData);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(`${shareData.text} - ${shareData.url}`);
            this.showMessage('Results copied to clipboard!', 'success');
        }
    }

    saveProfile() {
        if (!this.studentProfile) return;

        localStorage.setItem('aiAdvisorProfile', JSON.stringify(this.studentProfile));
        localStorage.setItem('aiAdvisorResults', JSON.stringify(this.analysisResult));
        
        this.showMessage('Profile and results saved!', 'success');
    }

    loadSavedProfile() {
        const savedProfile = localStorage.getItem('aiAdvisorProfile');
        const savedResults = localStorage.getItem('aiAdvisorResults');
        
        if (savedProfile) {
            this.studentProfile = JSON.parse(savedProfile);
            this.populateForm();
        }
        
        if (savedResults) {
            this.analysisResult = JSON.parse(savedResults);
        }
    }

    populateForm() {
        // Populate form fields with saved data
        if (this.studentProfile.name) {
            document.getElementById('studentName').value = this.studentProfile.name;
        }
        if (this.studentProfile.education) {
            document.getElementById('currentEducation').value = this.studentProfile.education;
        }
        // Add more field population as needed
    }

    showMessage(message, type = 'success') {
        // Reuse the existing showMessage function from script.js
        if (window.showMessage) {
            window.showMessage(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize AI Advisor UI when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit more to ensure all scripts are loaded
    setTimeout(() => {
        window.aiAdvisorUI = new AICareerAdvisorUI();
    }, 500);
});
