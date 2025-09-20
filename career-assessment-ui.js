// Enhanced Career Assessment UI
class CareerAssessmentUI {
    constructor() {
        this.assessment = new CareerAssessmentTest();
        this.currentSection = 1;
        this.currentQuestion = 0;
        this.totalSections = 4;
        this.initializeUI();
    }

    initializeUI() {
        this.replaceExistingAssessment();
        this.setupEventListeners();
    }

    replaceExistingAssessment() {
        const existingAssessment = document.getElementById('assessment');
        if (!existingAssessment) return;

        const enhancedAssessmentHTML = `
            <section id="enhanced-assessment" class="enhanced-assessment">
                <div class="container">
                    <div class="assessment-header">
                        <h2><i class="fas fa-compass"></i> Comprehensive Career Assessment</h2>
                        <p class="assessment-subtitle">Discover your perfect career path through our advanced 4-section assessment</p>
                        
                        <!-- Progress Bar -->
                        <div class="assessment-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" id="progressFill"></div>
                            </div>
                            <div class="progress-text">
                                <span id="progressText">Section 1 of 4</span>
                                <span id="progressPercentage">0%</span>
                            </div>
                        </div>
                    </div>

                    <!-- Assessment Introduction -->
                    <div id="assessmentIntro" class="assessment-intro">
                        <div class="intro-content">
                            <div class="intro-icon">
                                <i class="fas fa-rocket"></i>
                            </div>
                            <h3>Why Take Our Enhanced Career Assessment?</h3>
                            <div class="benefits-grid">
                                <div class="benefit-item">
                                    <i class="fas fa-bullseye"></i>
                                    <h4>Precise Career Matching</h4>
                                    <p>Get top 3 career recommendations with detailed match percentages and reasons</p>
                                </div>
                                <div class="benefit-item">
                                    <i class="fas fa-chart-line"></i>
                                    <h4>Skill Gap Analysis</h4>
                                    <p>Understand exactly what skills you have and what you need to develop</p>
                                </div>
                                <div class="benefit-item">
                                    <i class="fas fa-map-marked-alt"></i>
                                    <h4>Personalized Roadmap</h4>
                                    <p>Get step-by-step action plans with timelines and milestones</p>
                                </div>
                                <div class="benefit-item">
                                    <i class="fas fa-trending-up"></i>
                                    <h4>Market Insights</h4>
                                    <p>Learn about salary expectations, growth rates, and industry trends</p>
                                </div>
                            </div>
                            <div class="assessment-stats">
                                <div class="stat">
                                    <span class="stat-number">15-20</span>
                                    <span class="stat-label">Minutes</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-number">4</span>
                                    <span class="stat-label">Sections</span>
                                </div>
                                <div class="stat">
                                    <span class="stat-number">25+</span>
                                    <span class="stat-label">Questions</span>
                                </div>
                            </div>
                            <button id="startEnhancedAssessment" class="btn btn-primary btn-large">
                                <i class="fas fa-play"></i> Start Assessment
                            </button>
                        </div>
                    </div>

                    <!-- Assessment Questions -->
                    <div id="assessmentQuestions" class="assessment-questions" style="display: none;">
                        <div class="section-header">
                            <h3 id="sectionTitle">Skills & Interests</h3>
                            <p id="sectionDescription">Let's discover your natural strengths and what truly excites you</p>
                        </div>

                        <div class="question-container">
                            <div class="question-header">
                                <span class="question-number" id="questionNumber">Question 1</span>
                                <h4 id="questionText">Loading question...</h4>
                            </div>
                            
                            <div class="question-content" id="questionContent">
                                <!-- Dynamic question content will be inserted here -->
                            </div>

                            <div class="question-navigation">
                                <button id="prevQuestion" class="btn btn-secondary" style="display: none;">
                                    <i class="fas fa-arrow-left"></i> Previous
                                </button>
                                <button id="nextQuestion" class="btn btn-primary">
                                    Next <i class="fas fa-arrow-right"></i>
                                </button>
                                <button id="finishAssessment" class="btn btn-success" style="display: none;">
                                    <i class="fas fa-check"></i> Complete Assessment
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Assessment Results -->
                    <div id="assessmentResults" class="assessment-results" style="display: none;">
                        <div class="results-header">
                            <h3><i class="fas fa-trophy"></i> Your Career Assessment Results</h3>
                            <p>Based on your comprehensive responses, here's your personalized career guidance</p>
                        </div>

                        <!-- Top Career Matches -->
                        <div class="results-section">
                            <h4><i class="fas fa-star"></i> Top 3 Career Matches</h4>
                            <div id="careerMatches" class="career-matches">
                                <!-- Career matches will be populated here -->
                            </div>
                        </div>

                        <!-- Skill Analysis -->
                        <div class="results-section">
                            <h4><i class="fas fa-chart-radar"></i> Your Skill Profile</h4>
                            <div id="skillProfile" class="skill-profile">
                                <!-- Skill analysis will be populated here -->
                            </div>
                        </div>

                        <!-- Personalized Roadmaps -->
                        <div class="results-section">
                            <h4><i class="fas fa-route"></i> Personalized Career Roadmaps</h4>
                            <div id="careerRoadmaps" class="career-roadmaps">
                                <!-- Roadmaps will be populated here -->
                            </div>
                        </div>

                        <!-- Market Insights -->
                        <div class="results-section">
                            <h4><i class="fas fa-market"></i> Job Market Insights</h4>
                            <div id="marketInsights" class="market-insights">
                                <!-- Market insights will be populated here -->
                            </div>
                        </div>

                        <!-- Next Steps -->
                        <div class="results-section">
                            <h4><i class="fas fa-footsteps"></i> Your Next Steps</h4>
                            <div id="nextSteps" class="next-steps">
                                <!-- Next steps will be populated here -->
                            </div>
                        </div>

                        <div class="results-actions">
                            <button id="downloadReport" class="btn btn-primary">
                                <i class="fas fa-download"></i> Download Report
                            </button>
                            <button id="retakeAssessment" class="btn btn-outline">
                                <i class="fas fa-redo"></i> Retake Assessment
                            </button>
                            <button id="shareResults" class="btn btn-outline">
                                <i class="fas fa-share"></i> Share Results
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        `;

        existingAssessment.outerHTML = enhancedAssessmentHTML;
    }

    setupEventListeners() {
        // Start assessment
        const startBtn = document.getElementById('startEnhancedAssessment');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startAssessment());
        }

        // Navigation buttons
        const nextBtn = document.getElementById('nextQuestion');
        const prevBtn = document.getElementById('prevQuestion');
        const finishBtn = document.getElementById('finishAssessment');

        if (nextBtn) nextBtn.addEventListener('click', () => this.nextQuestion());
        if (prevBtn) prevBtn.addEventListener('click', () => this.previousQuestion());
        if (finishBtn) finishBtn.addEventListener('click', () => this.finishAssessment());

        // Results actions
        const downloadBtn = document.getElementById('downloadReport');
        const retakeBtn = document.getElementById('retakeAssessment');
        const shareBtn = document.getElementById('shareResults');

        if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadReport());
        if (retakeBtn) retakeBtn.addEventListener('click', () => this.retakeAssessment());
        if (shareBtn) shareBtn.addEventListener('click', () => this.shareResults());
    }

    startAssessment() {
        document.getElementById('assessmentIntro').style.display = 'none';
        document.getElementById('assessmentQuestions').style.display = 'block';
        this.currentSection = 1;
        this.currentQuestion = 0;
        this.loadQuestion();
        this.updateProgress();
    }

    loadQuestion() {
        const sectionKey = `section${this.currentSection}`;
        const section = this.assessment.assessmentData[sectionKey];
        
        if (!section || this.currentQuestion >= section.questions.length) {
            this.nextSection();
            return;
        }

        const question = section.questions[this.currentQuestion];
        
        // Update section info
        document.getElementById('sectionTitle').textContent = section.title;
        document.getElementById('sectionDescription').textContent = section.description;
        
        // Update question info
        const totalQuestions = this.getTotalQuestions();
        const currentQuestionNumber = this.getCurrentQuestionNumber();
        document.getElementById('questionNumber').textContent = `Question ${currentQuestionNumber} of ${totalQuestions}`;
        document.getElementById('questionText').textContent = question.question;
        
        // Load question content
        this.loadQuestionContent(question);
        
        // Update navigation
        this.updateNavigation();
    }

    loadQuestionContent(question) {
        const container = document.getElementById('questionContent');
        let html = '';

        switch (question.type) {
            case 'multiple_choice':
                html = this.renderMultipleChoice(question);
                break;
            case 'single_choice':
                html = this.renderSingleChoice(question);
                break;
            case 'ranking':
                html = this.renderRanking(question);
                break;
            case 'scale':
                html = this.renderScale(question);
                break;
            case 'scale_single':
                html = this.renderSingleScale(question);
                break;
        }

        container.innerHTML = html;
        this.attachQuestionEventListeners(question);
    }

    renderMultipleChoice(question) {
        return `
            <div class="multiple-choice-options">
                ${question.options.map(option => `
                    <label class="option-card">
                        <input type="checkbox" name="${question.id}" value="${option.value}">
                        <div class="option-content">
                            <span class="option-label">${option.label}</span>
                        </div>
                    </label>
                `).join('')}
            </div>
        `;
    }

    renderSingleChoice(question) {
        return `
            <div class="single-choice-options">
                ${question.options.map(option => `
                    <label class="option-card">
                        <input type="radio" name="${question.id}" value="${option.value}">
                        <div class="option-content">
                            <span class="option-label">${option.label}</span>
                        </div>
                    </label>
                `).join('')}
            </div>
        `;
    }

    renderRanking(question) {
        return `
            <div class="ranking-options">
                <p class="ranking-instruction">Drag to reorder from most important (top) to least important (bottom):</p>
                <div class="ranking-list" id="rankingList">
                    ${question.options.map((option, index) => `
                        <div class="ranking-item" data-value="${option.value}" data-rank="${index + 1}">
                            <span class="rank-number">${index + 1}</span>
                            <span class="rank-label">${option.label}</span>
                            <i class="fas fa-grip-vertical drag-handle"></i>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    renderScale(question) {
        return `
            <div class="scale-options">
                ${question.options.map(option => `
                    <div class="scale-item">
                        <label class="scale-label">${option.label}</label>
                        <div class="scale-input">
                            ${[1,2,3,4,5].map(value => `
                                <label class="scale-option">
                                    <input type="radio" name="${question.id}_${option.value}" value="${value}">
                                    <span class="scale-number">${value}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
                <div class="scale-legend">
                    <span>1 = Not at all</span>
                    <span>5 = Extremely</span>
                </div>
            </div>
        `;
    }

    renderSingleScale(question) {
        return `
            <div class="single-scale">
                <div class="scale-range">
                    <input type="range" id="${question.id}" name="${question.id}" 
                           min="${question.min}" max="${question.max}" value="3" 
                           class="scale-slider">
                    <div class="scale-labels">
                        <span>Very Unclear (1)</span>
                        <span>Somewhat Clear (3)</span>
                        <span>Very Clear (5)</span>
                    </div>
                </div>
                <div class="scale-value">
                    <span>Current Value: <strong id="${question.id}_value">3</strong></span>
                </div>
            </div>
        `;
    }

    attachQuestionEventListeners(question) {
        if (question.type === 'ranking') {
            this.setupDragAndDrop();
        } else if (question.type === 'scale_single') {
            const slider = document.getElementById(question.id);
            const valueDisplay = document.getElementById(`${question.id}_value`);
            if (slider && valueDisplay) {
                slider.addEventListener('input', (e) => {
                    valueDisplay.textContent = e.target.value;
                });
            }
        }
    }

    setupDragAndDrop() {
        const rankingList = document.getElementById('rankingList');
        if (!rankingList) return;

        let draggedElement = null;

        rankingList.addEventListener('dragstart', (e) => {
            draggedElement = e.target.closest('.ranking-item');
            e.target.style.opacity = '0.5';
        });

        rankingList.addEventListener('dragend', (e) => {
            e.target.style.opacity = '';
            this.updateRankingNumbers();
        });

        rankingList.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        rankingList.addEventListener('drop', (e) => {
            e.preventDefault();
            const dropTarget = e.target.closest('.ranking-item');
            if (dropTarget && dropTarget !== draggedElement) {
                const rect = dropTarget.getBoundingClientRect();
                const midpoint = rect.top + rect.height / 2;
                
                if (e.clientY < midpoint) {
                    rankingList.insertBefore(draggedElement, dropTarget);
                } else {
                    rankingList.insertBefore(draggedElement, dropTarget.nextSibling);
                }
            }
        });

        // Make items draggable
        rankingList.querySelectorAll('.ranking-item').forEach(item => {
            item.draggable = true;
        });
    }

    updateRankingNumbers() {
        const items = document.querySelectorAll('#rankingList .ranking-item');
        items.forEach((item, index) => {
            const rankNumber = item.querySelector('.rank-number');
            if (rankNumber) {
                rankNumber.textContent = index + 1;
                item.dataset.rank = index + 1;
            }
        });
    }

    saveCurrentResponse() {
        const sectionKey = `section${this.currentSection}`;
        const section = this.assessment.assessmentData[sectionKey];
        const question = section.questions[this.currentQuestion];
        
        let response = null;
        const sectionResponseKey = this.getSectionResponseKey();

        switch (question.type) {
            case 'multiple_choice':
                const checkedBoxes = document.querySelectorAll(`input[name="${question.id}"]:checked`);
                response = Array.from(checkedBoxes).map(cb => cb.value);
                break;
            case 'single_choice':
                const selectedRadio = document.querySelector(`input[name="${question.id}"]:checked`);
                response = selectedRadio ? selectedRadio.value : null;
                break;
            case 'ranking':
                const rankingItems = document.querySelectorAll('#rankingList .ranking-item');
                response = {};
                rankingItems.forEach(item => {
                    response[item.dataset.value] = parseInt(item.dataset.rank);
                });
                break;
            case 'scale':
                response = {};
                question.options.forEach(option => {
                    const selectedScale = document.querySelector(`input[name="${question.id}_${option.value}"]:checked`);
                    if (selectedScale) {
                        response[option.value] = parseInt(selectedScale.value);
                    }
                });
                break;
            case 'scale_single':
                const slider = document.getElementById(question.id);
                response = slider ? parseInt(slider.value) : null;
                break;
        }

        if (response !== null) {
            this.assessment.saveResponse(sectionResponseKey, question.id, response);
        }
    }

    getSectionResponseKey() {
        const keys = ['skillsInterests', 'personalityWorkStyle', 'futureGoalsLifestyle', 'careerReadinessAction'];
        return keys[this.currentSection - 1];
    }

    nextQuestion() {
        this.saveCurrentResponse();
        this.currentQuestion++;
        this.loadQuestion();
        this.updateProgress();
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
        } else if (this.currentSection > 1) {
            this.currentSection--;
            const sectionKey = `section${this.currentSection}`;
            const section = this.assessment.assessmentData[sectionKey];
            this.currentQuestion = section.questions.length - 1;
            this.loadQuestion();
        }
        this.updateProgress();
    }

    nextSection() {
        if (this.currentSection < this.totalSections) {
            this.currentSection++;
            this.currentQuestion = 0;
            this.loadQuestion();
        } else {
            this.showFinishButton();
        }
    }

    showFinishButton() {
        document.getElementById('nextQuestion').style.display = 'none';
        document.getElementById('finishAssessment').style.display = 'inline-block';
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        
        // Show/hide previous button
        if (this.currentSection === 1 && this.currentQuestion === 0) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-block';
        }

        // Check if this is the last question
        const sectionKey = `section${this.currentSection}`;
        const section = this.assessment.assessmentData[sectionKey];
        const isLastQuestionInSection = this.currentQuestion === section.questions.length - 1;
        const isLastSection = this.currentSection === this.totalSections;

        if (isLastQuestionInSection && isLastSection) {
            this.showFinishButton();
        }
    }

    updateProgress() {
        const totalQuestions = this.getTotalQuestions();
        const currentQuestionNumber = this.getCurrentQuestionNumber();
        const progressPercentage = Math.round((currentQuestionNumber / totalQuestions) * 100);
        
        document.getElementById('progressFill').style.width = `${progressPercentage}%`;
        document.getElementById('progressText').textContent = `Section ${this.currentSection} of ${this.totalSections}`;
        document.getElementById('progressPercentage').textContent = `${progressPercentage}%`;
    }

    getTotalQuestions() {
        return Object.values(this.assessment.assessmentData)
            .reduce((total, section) => total + section.questions.length, 0);
    }

    getCurrentQuestionNumber() {
        let count = 0;
        for (let i = 1; i < this.currentSection; i++) {
            const sectionKey = `section${i}`;
            count += this.assessment.assessmentData[sectionKey].questions.length;
        }
        return count + this.currentQuestion + 1;
    }

    finishAssessment() {
        this.saveCurrentResponse();
        const results = this.assessment.getAssessmentResults();
        this.displayResults(results);
    }

    displayResults(results) {
        document.getElementById('assessmentQuestions').style.display = 'none';
        document.getElementById('assessmentResults').style.display = 'block';
        
        this.displayCareerMatches(results.topCareers);
        this.displaySkillProfile(results.skillProfile);
        this.displayRoadmaps(results.roadmaps);
        this.displayMarketInsights(results.marketInsights);
        this.displayNextSteps(results.recommendations);
    }

    displayCareerMatches(careers) {
        const container = document.getElementById('careerMatches');
        container.innerHTML = careers.map((career, index) => `
            <div class="career-match-card">
                <div class="match-header">
                    <div class="match-rank">#${index + 1}</div>
                    <div class="match-info">
                        <h5>${career.title}</h5>
                        <p>${career.description}</p>
                    </div>
                    <div class="match-percentage">
                        <span class="percentage">${career.matchPercentage}%</span>
                        <span class="match-label">Match</span>
                    </div>
                </div>
                <div class="match-reasons">
                    <h6>Why this fits you:</h6>
                    <ul>
                        ${career.reasons.map(reason => `<li>${reason}</li>`).join('')}
                    </ul>
                </div>
                <div class="career-stats">
                    <div class="stat">
                        <span class="stat-label">Salary Range</span>
                        <span class="stat-value">₹${(career.salary_range.min/100000).toFixed(1)}L - ₹${(career.salary_range.max/100000).toFixed(1)}L</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">Growth Rate</span>
                        <span class="stat-value">${career.growth_rate}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">Demand</span>
                        <span class="stat-value">${career.demand_forecast}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    displaySkillProfile(skillProfile) {
        const container = document.getElementById('skillProfile');
        const skills = Object.entries(skillProfile)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 8);

        container.innerHTML = `
            <div class="skill-chart">
                ${skills.map(([skill, level]) => `
                    <div class="skill-item">
                        <div class="skill-info">
                            <span class="skill-name">${skill.replace('_', ' ').toUpperCase()}</span>
                            <span class="skill-level">${Math.round(level)}/5</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: ${(level/5)*100}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    displayRoadmaps(roadmaps) {
        const container = document.getElementById('careerRoadmaps');
        container.innerHTML = roadmaps.filter(roadmap => roadmap).map(roadmap => `
            <div class="roadmap-card">
                <h5><i class="fas fa-route"></i> ${roadmap.career} Roadmap</h5>
                <div class="roadmap-phases">
                    ${roadmap.phases.map(phase => `
                        <div class="phase-card">
                            <div class="phase-header">
                                <h6>${phase.phase}</h6>
                                <span class="phase-timeline">${phase.timeline}</span>
                            </div>
                            <p class="phase-focus">${phase.focus}</p>
                            <ul class="phase-goals">
                                ${phase.goals.map(goal => `<li>${goal}</li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    displayMarketInsights(insights) {
        const container = document.getElementById('marketInsights');
        container.innerHTML = insights.filter(insight => insight).map(insight => `
            <div class="insight-card">
                <h5><i class="fas fa-chart-line"></i> ${insight.career} Market Overview</h5>
                <div class="insight-stats">
                    <div class="insight-stat">
                        <span class="stat-label">Salary Range</span>
                        <span class="stat-value">${insight.salaryRange}</span>
                    </div>
                    <div class="insight-stat">
                        <span class="stat-label">Growth Rate</span>
                        <span class="stat-value">${insight.growthRate}</span>
                    </div>
                    <div class="insight-stat">
                        <span class="stat-label">Demand Forecast</span>
                        <span class="stat-value">${insight.demandForecast}</span>
                    </div>
                </div>
                <div class="insight-trends">
                    <h6>Industry Trends:</h6>
                    <div class="trend-tags">
                        ${insight.industryTrends.map(trend => `<span class="trend-tag">${trend}</span>`).join('')}
                    </div>
                </div>
                <div class="emerging-roles">
                    <h6>Emerging Roles:</h6>
                    <div class="role-tags">
                        ${insight.emergingRoles.map(role => `<span class="role-tag">${role}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayNextSteps(recommendations) {
        const container = document.getElementById('nextSteps');
        container.innerHTML = `
            <div class="recommendations-list">
                ${recommendations.map(rec => `
                    <div class="recommendation-card">
                        <div class="rec-priority">Priority ${rec.priority}</div>
                        <div class="rec-content">
                            <h6>${rec.career}</h6>
                            <p class="rec-action">${rec.action}</p>
                            <span class="rec-timeframe">${rec.timeframe}</span>
                        </div>
                        <div class="rec-resources">
                            <h6>Recommended Resources:</h6>
                            <ul>
                                ${rec.resources.map(resource => `<li>${resource}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    downloadReport() {
        // Implementation for downloading PDF report
        alert('Report download feature coming soon!');
    }

    retakeAssessment() {
        this.assessment = new CareerAssessmentTest();
        this.currentSection = 1;
        this.currentQuestion = 0;
        document.getElementById('assessmentResults').style.display = 'none';
        document.getElementById('assessmentIntro').style.display = 'block';
        this.updateProgress();
    }

    shareResults() {
        // Implementation for sharing results
        alert('Share feature coming soon!');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    if (typeof CareerAssessmentTest !== 'undefined') {
        setTimeout(() => {
            window.careerAssessmentUI = new CareerAssessmentUI();
        }, 500);
    }
});
