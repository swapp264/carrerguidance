const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Connect to local MongoDB
const LOCAL_URI = 'mongodb://localhost:27017/career_guidance';

// Define schemas (same as in server.js)
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    grade: { type: String, required: true },
    interests: [String],
    role: { type: String, enum: ['student', 'mentor'], default: 'student' },
    createdAt: { type: Date, default: Date.now }
});

const careerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    educationLevel: { type: String, required: true },
    subjects: [String],
    skills: [String],
    salary: String,
    duration: String,
    requirements: [String],
    opportunities: [String]
});

const collegeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    region: { type: String, required: true },
    type: { type: String, required: true },
    nirfRank: Number,
    established: Number,
    website: String,
    contact: String,
    address: String,
    facilities: [String],
    specializations: [String],
    mhtcetCutoffs: {
        computer: { type: Number, default: 0 },
        mechanical: { type: Number, default: 0 },
        electrical: { type: Number, default: 0 },
        civil: { type: Number, default: 0 },
        it: { type: Number, default: 0 },
        ai: { type: Number, default: 0 },
        dataScience: { type: Number, default: 0 }
    },
    fees: {
        government: String,
        private: String,
        nri: String
    },
    placement: {
        averagePackage: String,
        highestPackage: String,
        placementPercentage: String,
        topRecruiters: [String]
    },
    admissionProcess: [String],
    documents: [String],
    importantDates: [String],
    image: String
});

const careerRoadmapSchema = new mongoose.Schema({
    careerTitle: { type: String, required: true },
    currentPosition: { type: String, required: true },
    targetPosition: { type: String, required: true },
    steps: [{
        step: { type: String, required: true },
        description: { type: String, required: true },
        duration: String,
        requirements: [String],
        resources: [String]
    }]
});

const assessmentQuestionSchema = new mongoose.Schema({
    question: { type: String, required: true },
    options: [String],
    category: { type: String, required: true },
    weight: { type: Number, default: 1 }
});

const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    tags: [String],
    image: String,
    createdAt: { type: Date, default: Date.now }
});

// Create models
const User = mongoose.model('User', userSchema);
const Career = mongoose.model('Career', careerSchema);
const College = mongoose.model('College', collegeSchema);
const CareerRoadmap = mongoose.model('CareerRoadmap', careerRoadmapSchema);
const AssessmentQuestion = mongoose.model('AssessmentQuestion', assessmentQuestionSchema);
const Blog = mongoose.model('Blog', blogSchema);

async function exportData() {
    try {
        // Connect to local MongoDB
        await mongoose.connect(LOCAL_URI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('Connected to local MongoDB');

        // Create backup directory
        const backupDir = path.join(__dirname, 'backup');
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir);
        }

        // Export each collection
        const collections = [
            { name: 'users', model: User },
            { name: 'careers', model: Career },
            { name: 'colleges', model: College },
            { name: 'careerroadmaps', model: CareerRoadmap },
            { name: 'assessmentquestions', model: AssessmentQuestion },
            { name: 'blogs', model: Blog }
        ];

        for (const collection of collections) {
            try {
                const data = await collection.model.find({});
                const filePath = path.join(backupDir, `${collection.name}.json`);
                
                // Convert dates to strings for JSON serialization
                const jsonData = JSON.stringify(data, (key, value) => {
                    if (value instanceof Date) {
                        return value.toISOString();
                    }
                    return value;
                }, 2);
                
                fs.writeFileSync(filePath, jsonData);
                console.log(`✅ Exported ${data.length} ${collection.name} to ${filePath}`);
            } catch (error) {
                console.log(`⚠️  Could not export ${collection.name}: ${error.message}`);
            }
        }

        console.log('\n🎉 Data export completed!');
        console.log('📁 Check the "backup" folder for your exported data files.');
        
    } catch (error) {
        console.error('❌ Export failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

exportData(); 