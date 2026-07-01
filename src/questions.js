// File này để tạo mock data quiz
export const questions = [
  {
    id: 1,
    question: "Cú pháp [...todos] tạo ra một mảng có tính chất gì trong bộ nhớ RAM?",
    options: [
      "Giữ nguyên địa chỉ ô nhớ cũ của mảng gốc",
      "Tạo ra một ô nhớ mới tinh chứa bản sao mảng gốc",
      "Xóa sạch mảng gốc ngay lập tức",
      "Biến mảng gốc thành một Object"
    ],
    correctAnswer: 1 // Vị trí index của câu trả lời đúng (i bắt đầu từ 0)
  },
  {
    id: 2,
    question: "Trong React, hàm useEffect có mảng phụ thuộc rỗng [] sẽ chạy khi nào?",
    options: [
      "Chạy liên tục mỗi khi re-render",
      "Chạy một lần duy nhất trước khi render dữ liệu",
      "Chạy một lần duy nhất ngay sau khi Component được Mount thành công",
      "Chạy khi component bị unmount"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Hàm dọn rác (Cleanup Function) bên trong useEffect chạy tại thời điểm nào?",
    options: [
      "Chạy trước khi render lần đầu",
      "Chạy ngay trước lượt chạy tiếp theo của chính Effect đó hoặc khi Unmount",
      "Chạy sau khi lưu xong LocalStorage",
      "Chạy bất cứ khi nào user click chuột"
    ],
    correctAnswer: 1
  }
];