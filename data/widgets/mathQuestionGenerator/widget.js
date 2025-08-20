class MathQuestionWidget {
    constructor() {
      // 创建界面容器
      this.container = document.createElement('div');
      this.container.style.padding = '10px';
      
      // 添加标题
      this.title = document.createElement('h3');
      this.title.textContent = '数学题目生成器';
      this.container.appendChild(this.title);
      
      // 添加生成按钮
      this.btn = document.createElement('button');
      this.btn.textContent = '生成选择题';
      this.btn.onclick = this.generateChoiceQuestion.bind(this);
      this.container.appendChild(this.btn);
    }
    
    async generateChoiceQuestion() {
      // 生成随机变量
      const a = Math.floor(Math.random()*4)+1;
      const b = Math.floor(Math.random()*10)-5;
      const correct = Math.floor(Math.random()*4); // 0-3对应A-D
      
      // 创建题目内容
      const content = `
  ## ${this.generateID()}
  
  **题型**:: 选择题  
  **难度**:: ⭐️⭐️⭐️  
  **知识点**:: 二次函数  
  
  ### 题干
  二次函数 $f(x)=${a}x^2${b>=0?'+':''}${b}x$ 的对称轴是？
  
  ### 选项
  A. $x = ${(b/(2*a)).toFixed(2)}$  
  B. $x = ${(b/a).toFixed(2)}$  
  C. $x = ${(-b/(2*a)).toFixed(2)}$  
  D. $x = ${(-b/a).toFixed(2)}$  
  
  ### 答案
  ${String.fromCharCode(65+correct)}
      `;
      
      // 插入到文档
      await this.insertToDoc(content);
    }
    
    generateID() {
      const now = new Date();
      return `MATH-${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2,'0')}${now.getDate().toString().padStart(2,'0')}-${Math.floor(1000+Math.random()*9000)}`;
    }
    
    async insertToDoc(content) {
      // 获取当前光标位置
      const protyle = window.siyuan?.blockProtyle;
      if (!protyle) return;
      
      // 插入内容
      protyle.insert(content, false);
    }
    
    onload() {
      return this.container;
    }
  }
  
  // 挂件入口
  window.exports = MathQuestionWidget;