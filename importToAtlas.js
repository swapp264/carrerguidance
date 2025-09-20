const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Atlas connection string - UPDATE THIS WITH YOUR CREDENTIALS
const ATLAS_URI = 'mongodb+srv://careeruser:career123@cluster0.ss0vwih.mongodb.net/career_guidance?retryWrites=true&w=majority';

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
    totalSteps: { type: Number, required: true },
    estimatedDuration: { type: String, required: true },
    roadmap: [{
        stepNumber: { type: Number, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        duration: { type: String, required: true },
        requirements: [String],
        tasks: [String],
        exams: [String],
        tips: [String],
        isCompleted: { type: Boolean, default: false }
    }],
    prerequisites: [String],
    successRate: { type: String, required: true },
    difficulty: { type: String, required: true },
    investment: { type: String, required: true },
    alternatives: [String]
});

const assessmentQuestionSchema = new mongoose.Schema({
    question: { type: String, required: true },
    options: [{
        value: { type: String, required: true },
        text: { type: String, required: true }
    }],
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

async function importToAtlas() {
    try {
        console.log('🔄 Connecting to MongoDB Atlas...');
        
        // Connect to Atlas
        await mongoose.connect(ATLAS_URI, { 
            useNewUrlParser: true, 
            useUnifiedTopology: true 
        });
        console.log('✅ Connected to MongoDB Atlas successfully!');

        const backupDir = path.join(__dirname, 'backup');

        // Import each collection
        const collections = [
            { name: 'users', model: User, file: 'users.json' },
            { name: 'careers', model: Career, file: 'careers.json' },
            { name: 'colleges', model: College, file: 'colleges.json' },
            { name: 'careerroadmaps', model: CareerRoadmap, file: 'careerroadmaps.json' },
            { name: 'assessmentquestions', model: AssessmentQuestion, file: 'assessmentquestions.json' },
            { name: 'blogs', model: Blog, file: 'blogs.json' }
        ];

        for (const collection of collections) {
            try {
                const filePath = path.join(backupDir, collection.file);
                
                if (fs.existsSync(filePath)) {
                    console.log(`📁 Reading ${collection.file}...`);
                    const jsonData = fs.readFileSync(filePath, 'utf8');
                    const data = JSON.parse(jsonData);
                    
                    // Convert date strings back to Date objects
                    const processedData = data.map(item => {
                        if (item.createdAt) {
                            item.createdAt = new Date(item.createdAt);
                        }
                        return item;
                    });
                    
                    console.log(`🗑️  Clearing existing ${collection.name} data...`);
                    await collection.model.deleteMany({});
                    
                    if (processedData.length > 0) {
                        console.log(`📤 Importing ${processedData.length} ${collection.name}...`);
                        await collection.model.insertMany(processedData);
                        console.log(`✅ Successfully imported ${processedData.length} ${collection.name}`);
                    } else {
                        console.log(`⚠️  No data found in ${collection.file}`);
                    }
                } else {
                    console.log(`❌ File not found: ${collection.file}`);
                }
            } catch (error) {
                console.log(`❌ Error importing ${collection.name}: ${error.message}`);
            }
        }

        console.log('\n🎉 Data import to Atlas completed!');
        console.log('🌐 Your data is now available on MongoDB Atlas');
        console.log('🚀 You can now deploy your app and it will use Atlas data');
        
    } catch (error) {
        console.error('❌ Import failed:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('1. Check your username and password in the connection string');
        console.log('2. Make sure your IP is whitelisted in Atlas Network Access');
        console.log('3. Verify the database user exists in Atlas Database Access');
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from Atlas');
    }
}

importToAtlas(); 