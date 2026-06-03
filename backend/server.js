import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all requests (especially from Vite dev server http://localhost:5173)
app.use(cors());
app.use(express.json());

// Paths to our JSON local database files
const QUIZZES_FILE = path.join(__dirname, 'data', 'quizzes.json');
const ATTEMPTS_FILE = path.join(__dirname, 'data', 'attempts.json');
const PROGRESS_FILE = path.join(__dirname, 'data', 'progress.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');

// Helper to read JSON file safely
async function readJSON(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return filePath.endsWith('progress.json') ? {} : [];
  }
}

// Helper to write JSON file safely
async function writeJSON(filePath, data) {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing file ${filePath}:`, error);
  }
}

// GET ALL QUIZZES
app.get('/api/quizzes', async (req, res) => {
  try {
    const quizzes = await readJSON(QUIZZES_FILE);
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve quizzes' });
  }
});

// GET SINGLE QUIZ
app.get('/api/quizzes/:id', async (req, res) => {
  try {
    const quizzes = await readJSON(QUIZZES_FILE);
    const quiz = quizzes.find(q => String(q.id) === String(req.params.id));
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve quiz' });
  }
});

// GET QUESTIONS FOR A QUIZ
app.get('/api/quizzes/:id/questions', async (req, res) => {
  try {
    const quizzes = await readJSON(QUIZZES_FILE);
    const quiz = quizzes.find(q => String(q.id) === String(req.params.id));
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }
    res.json(quiz.questions || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve questions' });
  }
});

// POST SAVE NEW QUIZ
app.post('/api/quizzes', async (req, res) => {
  try {
    const { title, questions, user, subject } = req.body;
    if (!title || !questions || !Array.isArray(questions)) {
      return res.status(400).json({ error: 'Invalid quiz payload data' });
    }

    const quizzes = await readJSON(QUIZZES_FILE);
    const newQuiz = {
      id: Date.now().toString(),
      title,
      subject: subject || 'General',
      questions: questions.map((q, idx) => ({
        id: q.id || idx + 1,
        question: q.question,
        options: q.options,
        answer: q.answer
      })),
      createdAt: new Date().toISOString(),
      createdBy: {
        uid: user?.uid || 'mock-teacher-1',
        name: user?.name || 'Teacher',
        role: user?.role || 'teacher'
      }
    };

    quizzes.push(newQuiz);
    await writeJSON(QUIZZES_FILE, quizzes);
    res.status(201).json(newQuiz);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save quiz' });
  }
});

// POST SUBMIT ATTEMPT
app.post('/api/quizzes/:id/submit', async (req, res) => {
  try {
    const quizId = req.params.id;
    const { submissionData, user } = req.body;
    if (!submissionData) {
      return res.status(400).json({ error: 'Submission data is required' });
    }

    const attempts = await readJSON(ATTEMPTS_FILE);
    const userId = user?.uid || 'guest';
    const userName = user?.name || 'Guest';

    const newAttempt = {
      ...submissionData,
      quizId,
      userId,
      userName,
      submittedAt: new Date().toISOString()
    };

    attempts.push(newAttempt);
    await writeJSON(ATTEMPTS_FILE, attempts);

    // UPDATE USER PROGRESS
    const progressMap = await readJSON(PROGRESS_FILE);
    const key = `${userId}_${quizId}`;
    progressMap[key] = {
      userId,
      quizId,
      progress: 100,
      status: 'attempted',
      lastScore: submissionData.score || 0,
      updatedAt: new Date().toISOString()
    };
    await writeJSON(PROGRESS_FILE, progressMap);

    res.status(201).json(newAttempt);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit attempt' });
  }
});

// GET USER PROGRESS
app.get('/api/progress/:userId', async (req, res) => {
  try {
    const progressMap = await readJSON(PROGRESS_FILE);
    const userProgress = {};
    const userId = req.params.userId;

    Object.values(progressMap).forEach(data => {
      if (data.userId === userId) {
        userProgress[data.quizId] = data;
      }
    });

    res.json(userProgress);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve progress' });
  }
});

// GET ALL ATTEMPTS
app.get('/api/attempts', async (req, res) => {
  try {
    const attempts = await readJSON(ATTEMPTS_FILE);
    res.json(attempts);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve attempts' });
  }
});

// POST GENERATE AI QUIZ (GEMINI API INTEGRATION)
app.post('/api/quizzes/generate', async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Content topic cannot be null or empty.' });
    }

    // Try finding API key from .env or environment variable
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || !apiKey.trim()) {
      console.error('Quiz generation failed: Gemini API key is not configured.');
      return res.status(500).json({ 
        error: 'Gemini API key is not configured. Please set the GEMINI_API_KEY environment variable.' 
      });
    }

    console.log(`Generating quiz questions for topic: "${content.substring(0, 50)}..."`);

    // Standard Gemini Endpoint URL (Using gemini-2.5-flash)
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `Generate exactly 5 multiple-choice questions (MCQs) about the topic: ${content}.\n` +
      `The output must be a valid JSON array, containing objects with exactly these keys: "question", "options", "answer".\n` +
      `- "question" must be a string.\n` +
      `- "options" must be a JSON array of exactly 4 strings.\n` +
      `- "answer" must be a string that exactly matches one of the options in the "options" array.\n` +
      `Return ONLY the raw JSON array. Do not include markdown code block formatting.`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json"
      }
    };

    let responseJson = null;
    let errorDetails = null;

    // Retry configuration (up to 3 attempts)
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        console.log(`Sending call to Gemini API (Attempt ${attempt}/3)...`);
        const response = await fetch(geminiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
          throw new Error(`Gemini API returned status ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
          throw new Error('Gemini candidate content parts text is empty or missing.');
        }

        const parsedQuestions = JSON.parse(text.trim());
        if (!Array.isArray(parsedQuestions)) {
          throw new Error('Parsed response text is not a JSON array.');
        }

        // Validate structure of generated questions
        const validatedQuestions = [];
        for (const q of parsedQuestions) {
          if (
            q.question && typeof q.question === 'string' &&
            Array.isArray(q.options) && q.options.length === 4 &&
            q.answer && typeof q.answer === 'string' &&
            q.options.includes(q.answer)
          ) {
            validatedQuestions.push({
              id: Date.now() + Math.random(), // Unique temporary ID
              question: q.question,
              options: q.options,
              answer: q.answer
            });
          } else {
            console.warn('Discarding invalid generated question structure:', q);
          }
        }

        if (validatedQuestions.length === 0) {
          throw new Error('No valid quiz questions could be parsed from Gemini response.');
        }

        responseJson = {
          title: `${content.substring(0, 30)}${content.length > 30 ? '...' : ''} Quiz`,
          subject: content.substring(0, 25).trim(),
          questions: validatedQuestions
        };
        break; // Success! Break out of the retry loop.
      } catch (err) {
        console.error(`Attempt ${attempt} failed:`, err.message);
        errorDetails = err.message;
        if (attempt < 3) {
          // Wait 1 second before retrying
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
    }

    if (!responseJson) {
      return res.status(500).json({ 
        error: `Failed to generate quiz using Gemini API: ${errorDetails}` 
      });
    }

    console.log(`Successfully generated quiz with ${responseJson.questions.length} questions.`);
    res.json(responseJson);

  } catch (err) {
    console.error('Server error generating quiz:', err);
    res.status(500).json({ error: 'Internal server error while generating quiz.' });
  }
});

// Password hashing helper using native SHA-256
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// POST SIGNUP
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, role, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const users = await readJSON(USERS_FILE);
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const newUser = {
      uid: 'user-' + Date.now().toString() + '-' + Math.floor(Math.random() * 1000).toString(),
      email: email.toLowerCase(),
      password: hashPassword(password),
      role: role || 'student',
      name: name || email.split('@')[0],
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    await writeJSON(USERS_FILE, users);

    // Return user info without password
    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({ user: userWithoutPassword });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error during signup' });
  }
});

// POST LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const users = await readJSON(USERS_FILE);
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const hashedPassword = hashPassword(password);
    if (user.password !== hashedPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Return user info without password
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error during login' });
  }
});

// GET LEADERBOARD
app.get('/api/leaderboard', async (req, res) => {
  try {
    const attempts = await readJSON(ATTEMPTS_FILE);
    
    // Group attempts by student
    const studentStats = {};
    attempts.forEach(att => {
      const uid = att.userId;
      if (!uid) return;
      
      const name = att.userName || 'Anonymous Student';
      
      // Exclude teachers from leaderboard
      if (name.toLowerCase().includes('teacher')) return;
      
      if (!studentStats[uid]) {
        studentStats[uid] = {
          id: uid,
          name: name,
          totalScore: 0,
          attemptsCount: 0
        };
      }
      studentStats[uid].totalScore += att.score;
      studentStats[uid].attemptsCount += 1;
    });

    // Compute average score and map to response structure
    const leaderboard = Object.values(studentStats)
      .map(s => {
        const avgScore = Math.round(s.totalScore / s.attemptsCount);
        return {
          id: s.id,
          name: s.name,
          score: avgScore,
          avatar: `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${encodeURIComponent(s.name)}`
        };
      })
      .sort((a, b) => b.score - a.score);

    res.json(leaderboard);
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({ error: 'Internal server error fetching leaderboard' });
  }
});

// GET STUDENTS LIST FOR TEACHERS
app.get('/api/teachers/students', async (req, res) => {
  try {
    const users = await readJSON(USERS_FILE);
    const attempts = await readJSON(ATTEMPTS_FILE);
    
    // Filter registered students
    const studentsMap = {};
    
    users.forEach(u => {
      if (u.role === 'student') {
        studentsMap[u.uid] = {
          uid: u.uid,
          name: u.name || 'Anonymous',
          email: u.email,
          createdAt: u.createdAt,
          attempts: [],
          totalScore: 0,
          avgScore: 0
        };
      }
    });
    
    // Process attempts
    attempts.forEach(att => {
      if (!att.userId) return;
      
      // Exclude teachers from student list
      if (att.userName?.toLowerCase().includes('teacher')) return;
      
      // If student is not in map (e.g. legacy/mock user), add them
      if (!studentsMap[att.userId]) {
        studentsMap[att.userId] = {
          uid: att.userId,
          name: att.userName || 'Anonymous Student',
          email: 'N/A',
          createdAt: att.submittedAt || new Date().toISOString(),
          attempts: [],
          totalScore: 0,
          avgScore: 0
        };
      }
      
      studentsMap[att.userId].attempts.push(att);
      studentsMap[att.userId].totalScore += att.score;
    });
    
    // Compute average scores
    const studentsList = Object.values(studentsMap).map(s => {
      const attemptsCount = s.attempts.length;
      return {
        uid: s.uid,
        name: s.name,
        email: s.email,
        createdAt: s.createdAt,
        attemptsCount,
        avgScore: attemptsCount > 0 ? Math.round(s.totalScore / attemptsCount) : 0,
        lastActive: attemptsCount > 0 
          ? s.attempts.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))[0].submittedAt 
          : s.createdAt,
        attempts: s.attempts
      };
    });
    
    res.json(studentsList);
  } catch (err) {
    console.error('Error fetching students list:', err);
    res.status(500).json({ error: 'Internal server error fetching students list' });
  }
});

// Root check endpoint
app.get('/', (req, res) => {
  res.send('Mavan Quiz Engine Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
