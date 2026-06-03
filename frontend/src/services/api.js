const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// GENERATE QUIZ
export async function generateQuiz(content) {
  const response = await fetch(`${API_BASE_URL}/quizzes/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ content })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to generate quiz");
  }

  return await response.json();
}

// SAVE QUIZ
export async function saveQuiz(
  quizData,
  user = {
    name: "Teacher",
    uid: "mock-1",
    role: "teacher"
  }
) {
  const response = await fetch(`${API_BASE_URL}/quizzes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: quizData.title,
      questions: quizData.questions,
      user
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to save quiz");
  }

  return await response.json();
}

// FETCH ALL QUIZZES
export async function fetchQuizzes() {
  const response = await fetch(`${API_BASE_URL}/quizzes`);
  if (!response.ok) {
    throw new Error("Failed to fetch quizzes");
  }
  return await response.json();
}

// FETCH SINGLE QUIZ
export async function fetchQuiz(quizId) {
  const response = await fetch(`${API_BASE_URL}/quizzes/${quizId}`);
  if (!response.ok) {
    throw new Error("Quiz not found");
  }
  return await response.json();
}

// FETCH QUESTIONS
export async function fetchQuestions(quizId) {
  const response = await fetch(`${API_BASE_URL}/quizzes/${quizId}/questions`);
  if (!response.ok) {
    throw new Error("Failed to fetch questions");
  }
  return await response.json();
}

// SUBMIT ATTEMPT
export async function submitAttempt(quizId, submissionData, user) {
  const response = await fetch(`${API_BASE_URL}/quizzes/${quizId}/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      submissionData,
      user
    })
  });

  if (!response.ok) {
    throw new Error("Failed to submit attempt");
  }

  return await response.json();
}

// FETCH USER PROGRESS
export async function fetchUserProgress(userId) {
  const response = await fetch(`${API_BASE_URL}/progress/${userId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch user progress");
  }
  return await response.json();
}

// FETCH ALL ATTEMPTS
export async function fetchAttempts() {
  const response = await fetch(`${API_BASE_URL}/attempts`);
  if (!response.ok) {
    throw new Error("Failed to fetch attempts");
  }
  return await response.json();
}

// AUTH SIGNUP
export async function authSignup(email, password, role, name) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password, role, name })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to sign up");
  }

  return await response.json();
}

// AUTH LOGIN
export async function authLogin(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Failed to log in");
  }

  return await response.json();
}

// FETCH LEADERBOARD
export async function fetchLeaderboard() {
  const response = await fetch(`${API_BASE_URL}/leaderboard`);
  if (!response.ok) {
    throw new Error("Failed to fetch leaderboard");
  }
  return await response.json();
}

// FETCH STUDENTS (FOR TEACHER)
export async function fetchStudents() {
  const response = await fetch(`${API_BASE_URL}/teachers/students`);
  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }
  return await response.json();
}