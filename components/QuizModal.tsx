
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizModalProps {
  question: QuizQuestion;
  onClose: (correct: boolean) => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ question, onClose }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
  };

  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg m-4 transform transition-all animate-jump-in">
        <h2 className="text-2xl font-bold mb-4 text-slate-800">Câu hỏi kiến thức!</h2>
        <p className="text-lg mb-6 text-slate-700">{question.question}</p>
        <div className="space-y-3">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ";
            if (isAnswered) {
              if (index === question.correctAnswer) {
                buttonClass += "bg-green-100 border-green-500 text-green-800";
              } else if (isSelected) {
                buttonClass += "bg-red-100 border-red-500 text-red-800";
              } else {
                 buttonClass += "bg-gray-100 border-gray-300";
              }
            } else {
               buttonClass += "bg-white border-gray-300 hover:bg-blue-50 hover:border-blue-400";
            }
            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={buttonClass}
              >
                {option}
              </button>
            );
          })}
        </div>
        {isAnswered && (
          <div className={`mt-6 p-4 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
            <h3 className={`font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? "Chính xác!" : "Chưa đúng lắm!"}
            </h3>
            <p className="text-sm text-slate-600 mt-1">{question.explanation}</p>
            <button
              onClick={() => onClose(isCorrect)}
              className="mt-4 w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600"
            >
              Tiếp tục
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;
