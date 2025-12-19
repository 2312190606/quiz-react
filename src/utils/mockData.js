export const generateMockData = () => {
  const questions = [];
  const users = [];
  
  // 生成题目数据
  for (let i = 1; i <= 50; i++) {
    questions.push({
      id: i,
      questionText: `题目${i}: JavaScript中的闭包是什么？`,
      options: [
        `A. 一种函数调用方式`,
        `B. 函数与其词法环境的组合`,
        `C. 变量的作用域`,
        `D. 异步编程模式`
      ],
      answer: ['a', 'b', 'c', 'd'][Math.floor(Math.random() * 4)]
    });
  }
  
  // 生成用户数据
  for (let i = 1; i <= 30; i++) {
    users.push({
      id: i,
      userName: `用户${i}`,
      userRole: i % 3 === 0 ? 1 : 0,
      updateTime: `2024-01-${String(i).padStart(2, '0')} 10:00:00`
    });
  }
  
  return { questions, users };
};