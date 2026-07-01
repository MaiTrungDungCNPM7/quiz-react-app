import { useReducer } from 'react';
import { questions } from './questions';
import './App.css'; 

// Định nghĩa trạng thái ban đầu (Initial State)
const initialState = {
  currentQ: 0,    // Vị trí câu hỏi hiện tại (index 0, 1, 2...)
  score: 0,       // Điểm số hiện tại của người chơi
  answers: {},    // Lưu lại lịch sử trả lời của user. Định dạng: { [questionIndex]: selectedOptionIndex }
  done: false     // Trạng thái đã hoàn thành bài thi hay chưa
};

// 2. Định nghĩa hàm điều hướng trạng thái (Reducer Function)
function quizReducer(state, action) {
  switch (action.type) {
    case 'ANSWER': {
      // Nếu câu này đã được trả lời rồi thì khóa lại không cho bấm chọn câu khác nữa
      if (state.answers[state.currentQ] !== undefined) return state;

      const currentQuestion = questions[state.currentQ];
      const isCorrect = currentQuestion.correctAnswer === action.payload;

      return {
        ...state,
        // Lưu câu trả lời của user vào object answers bằng cách tạo bản sao mới
        answers: { ...state.answers, [state.currentQ]: action.payload },
        // Nếu đúng thì cộng 10 điểm, sai giữ nguyên điểm
        score: isCorrect ? state.score + 10 : state.score
      };
    }
    
    case 'NEXT': {
      const isLastQuestion = state.currentQ === questions.length - 1;
      
      if (isLastQuestion) {
        // Nếu là câu cuối cùng -> Đánh dấu hoàn thành (done: true)
        return { ...state, done: true };
      } else {
        // Nếu chưa phải câu cuối -> Tăng vị trí câu hỏi lên 1
        return { ...state, currentQ: state.currentQ + 1 };
      }
    }
    
    case 'RESET':
      // Trả mọi thứ về trạng thái ban đầu để chơi lại từ đầu
      return initialState;
      
    default:
      return state;
  }
}

// 3. Component chính
function App() {
  const [state, dispatch] = useReducer(quizReducer, initialState);
  const { currentQ, score, answers, done } = state;

  const currentQuestion = questions[currentQ];
  const hasAnswered = answers[currentQ] !== undefined; // Kiểm tra user đã bấm chọn đáp án cho câu này chưa

  // Giao diện kết thúc bài thi
  if (done) {
    return (
      <div className="quiz-container text-center">
        <h2>Chúc mừng bạn đã hoàn thành!</h2>
        <p className="final-score">Số điểm của bạn là: <strong>{score} / {questions.length * 10}</strong></p>
        <button 
          className="btn btn-reset" 
          onClick={() => dispatch({ type: 'RESET' })}
        >
          Làm lại từ đầu
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      {/* Thanh tiến trình / Header */}
      <div className="quiz-header">
        <span>Câu hỏi {currentQ + 1} / {questions.length}</span>
        <span>Điểm hiện tại: {score}</span>
      </div>

      {/* Nội dung câu hỏi */}
      <h3 className="question-text">{currentQuestion.question}</h3>

      {/* Danh sách các lựa chọn đáp án */}
      <div className="options-list">
        {currentQuestion.options.map((option, index) => {
          // Tính toán class CSS động để đổi màu khi chọn đúng/sai sau khi đã click
          let optionClass = "option-btn";
          if (hasAnswered) {
            if (index === currentQuestion.correctAnswer) {
              optionClass += " correct"; // Đáp án đúng hiện màu xanh lá
            } else if (answers[currentQ] === index) {
              optionClass += " incorrect"; // Đáp án user chọn bị sai hiện màu đỏ
            } else {
              optionClass += " disabled"; // Các đáp án khác bị mờ đi
            }
          }

          return (
            <button
              key={index}
              className={optionClass}
              onClick={() => dispatch({ type: 'ANSWER', payload: index })}
              disabled={hasAnswered} // Đã chọn rồi thì khóa cứng nút vừa chọn, không thể chọn lại đáp án
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Nút điều hướng tiếp theo */}
      {hasAnswered && (
        <button 
          className="btn btn-next"
          onClick={() => dispatch({ type: 'NEXT' })}
        >
          {/* Nếu trong mảng đã hết phần tử câu hỏi (index vượt quá số ban đầu) thì sẽ hiện xem kết quả, nếu vẫn còn thì chuyển câu kế tiếp */}
          {currentQ === questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo ->"} 
        </button>
      )}
    </div>
  );
}

export default App;