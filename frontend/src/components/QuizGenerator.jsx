import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ChevronRight, Check, Loader2, Send } from 'lucide-react';
import { generateQuiz, saveQuiz } from '../services/api';
import { useAuth } from '../context/AuthContext';


const QuizGenerator = ({ onCancel }) => {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [preview, setPreview] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleGenerate = async () => {
    if (!content.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateQuiz(content);
      setPreview(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const updateTitle = (val) => {
    setPreview({ ...preview, title: val });
  };

  const updateQuestionText = (idx, val) => {
    const newQuestions = [...preview.questions];
    newQuestions[idx].question = val;
    setPreview({ ...preview, questions: newQuestions });
  };

  const updateOptionText = (qIdx, oIdx, val) => {
    const newQuestions = [...preview.questions];
    const oldVal = newQuestions[qIdx].options[oIdx];
    newQuestions[qIdx].options[oIdx] = val;
    
    // If the changed option was the correct answer, update the answer reference too
    if (newQuestions[qIdx].answer === oldVal) {
      newQuestions[qIdx].answer = val;
    }
    
    setPreview({ ...preview, questions: newQuestions });
  };

  const setCorrectAnswer = (qIdx, val) => {
    const newQuestions = [...preview.questions];
    newQuestions[qIdx].answer = val;
    setPreview({ ...preview, questions: newQuestions });
  };

  const deleteQuestion = (idx) => {
    const newQuestions = preview.questions.filter((_, i) => i !== idx);
    setPreview({ ...preview, questions: newQuestions });
  };

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now(),
      question: "New Question",
      options: ["Option 1", "Option 2", "Option 3", "Option 4"],
      answer: "Option 1"
    };
    setPreview({ ...preview, questions: [...preview.questions, newQuestion] });
  };

  const handleSave = async () => {
    if (!preview) return;
    setIsSaving(true);
    try {
      await saveQuiz({
        title: preview.title || "Generated Quiz",
        subject: preview.subject || "General",
        questions: preview.questions
      }, user);
      onCancel();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-black text-text-main uppercase tracking-tight">
          {!preview ? "Generate AI Quiz" : "Edit Generated Quiz"}
        </h2>
        <button 
          onClick={onCancel}
          className="p-2 hover:bg-surface-raised rounded-full transition-colors text-text-muted"
        >
          <X size={20} />
        </button>
      </div>

      {!preview ? (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          {/* Inner card subtle top glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

          <div className="mb-6">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1">Topic or Content</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your course content, notes, or a topic here..."
              className="w-full h-48 bg-canvas border border-border rounded-xl p-4 text-xs text-text-main focus:border-accent outline-none transition-all resize-none"
            />
          </div>

          <div className="flex justify-end">
            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !content.trim()}
              className="px-8 py-3 bg-accent hover:opacity-90 disabled:opacity-50 text-canvas font-bold text-xs uppercase tracking-wider rounded-full flex items-center gap-2 transition-all shadow-soft"
            >
              {isGenerating ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Generate Quiz
                </>
              )}
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* TITLE EDIT */}
          <div className="bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Inner card subtle top glow */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

            <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1">Quiz Title</label>
            <input 
              type="text"
              value={preview.title}
              onChange={(e) => updateTitle(e.target.value)}
              className="w-full bg-canvas border border-border rounded-xl p-4 text-sm text-text-main focus:border-accent outline-none"
            />
          </div>

          {/* QUESTIONS LIST */}
          <div className="space-y-4">
            {preview.questions.map((q, qIdx) => (
              <div key={qIdx} className="bg-canvas/95 dark:bg-zinc-900/60 border border-border rounded-[2rem] p-8 shadow-2xl backdrop-blur-xl relative group overflow-hidden">
                {/* Inner card subtle top glow */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent" />

                <button 
                  onClick={() => deleteQuestion(qIdx)}
                  className="absolute top-4 right-4 p-2 text-text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <X size={18} />
                </button>
                
                <div className="mb-4">
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1.5 ml-1">Question {qIdx + 1}</label>
                  <textarea 
                    value={q.question}
                    onChange={(e) => updateQuestionText(qIdx, e.target.value)}
                    className="w-full bg-canvas border border-border rounded-xl p-4 text-xs text-text-main focus:border-accent outline-none resize-none"
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className="relative">
                      <input 
                        type="text"
                        value={opt}
                        onChange={(e) => updateOptionText(qIdx, oIdx, e.target.value)}
                        className={`w-full bg-canvas border rounded-xl p-3 pl-12 text-xs focus:border-accent outline-none transition-all ${
                          opt === q.answer ? 'border-green-500/50 ring-1 ring-green-500/20' : 'border-border'
                        }`}
                      />
                      <button 
                        onClick={() => setCorrectAnswer(qIdx, opt)}
                        className={`absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          opt === q.answer ? 'bg-green-500 text-canvas' : 'bg-surface-raised text-text-muted hover:bg-green-500/20'
                        }`}
                      >
                        <Check size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            <button 
              onClick={addQuestion}
              className="px-6 py-3 border border-border rounded-full text-text-main font-bold text-xs uppercase tracking-wider hover:bg-surface-raised transition-all flex items-center gap-2 shadow-subtle bg-surface"
            >
              + Add Question
            </button>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setPreview(null)}
                className="px-6 py-3 text-text-muted hover:text-text-main transition-colors font-bold text-xs uppercase tracking-wider"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={isSaving || preview.questions.length === 0}
                className="px-10 py-3 bg-accent hover:opacity-90 text-canvas font-bold text-xs uppercase tracking-wider rounded-full flex items-center gap-2 transition-all shadow-soft"
              >
                {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                Publish Quiz
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default QuizGenerator;