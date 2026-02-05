class MathApp {
    constructor() {
        this.score = 0;
        this.correct = 0;
        this.wrong = 0;
        this.currentAnswer = null;
        this.difficulty = 'medium';
        this.operations = ['+', '-', '×', '÷'];
        
        this.initializeElements();
        this.attachEventListeners();
        this.generateQuestion();
    }

    initializeElements() {
        this.scoreEl = document.getElementById('score');
        this.correctEl = document.getElementById('correct');
        this.wrongEl = document.getElementById('wrong');
        this.questionEl = document.getElementById('question');
        this.answerEl = document.getElementById('answer');
        this.submitBtn = document.getElementById('submit-btn');
        this.newQuestionBtn = document.getElementById('new-question-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.feedbackEl = document.getElementById('feedback');
        this.difficultySelect = document.getElementById('difficulty');
        this.operationCheckboxes = document.querySelectorAll('input[name="operation"]');
    }

    attachEventListeners() {
        this.submitBtn.addEventListener('click', () => this.checkAnswer());
        this.newQuestionBtn.addEventListener('click', () => this.generateQuestion());
        this.resetBtn.addEventListener('click', () => this.resetScore());
        this.difficultySelect.addEventListener('change', (e) => {
            this.difficulty = e.target.value;
            this.generateQuestion();
        });
        
        this.operationCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.updateOperations());
        });

        this.answerEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.checkAnswer();
            }
        });
    }

    updateOperations() {
        this.operations = Array.from(this.operationCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (this.operations.length === 0) {
            alert('Please select at least one operation!');
            // Re-check the first checkbox
            this.operationCheckboxes[0].checked = true;
            this.operations = [this.operationCheckboxes[0].value];
        }
        
        this.generateQuestion();
    }

    getDifficultyRange() {
        switch(this.difficulty) {
            case 'easy':
                return { min: 1, max: 10 };
            case 'hard':
                return { min: 1, max: 100 };
            default: // medium
                return { min: 1, max: 50 };
        }
    }

    generateQuestion() {
        const range = this.getDifficultyRange();
        const operation = this.operations[Math.floor(Math.random() * this.operations.length)];
        
        let num1, num2, answer;
        
        switch(operation) {
            case '+':
                num1 = this.randomInt(range.min, range.max);
                num2 = this.randomInt(range.min, range.max);
                answer = num1 + num2;
                break;
            case '-':
                num1 = this.randomInt(range.min, range.max);
                num2 = this.randomInt(range.min, num1); // Ensure positive result
                answer = num1 - num2;
                break;
            case '×':
                num1 = this.randomInt(range.min, Math.min(12, range.max)); // Keep multiplication manageable
                num2 = this.randomInt(range.min, Math.min(12, range.max));
                answer = num1 * num2;
                break;
            case '÷':
                // Generate division problems that result in whole numbers
                num2 = this.randomInt(2, Math.min(12, range.max));
                answer = this.randomInt(range.min, Math.floor(range.max / num2));
                num1 = num2 * answer;
                break;
        }
        
        this.currentAnswer = answer;
        this.questionEl.textContent = `${num1} ${operation} ${num2} = ?`;
        this.answerEl.value = '';
        this.answerEl.classList.remove('correct', 'wrong');
        this.feedbackEl.textContent = '';
        this.feedbackEl.classList.remove('correct', 'wrong');
        this.answerEl.focus();
    }

    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    checkAnswer() {
        const userAnswer = parseInt(this.answerEl.value);
        
        if (isNaN(userAnswer)) {
            this.feedbackEl.textContent = 'Please enter a valid number!';
            this.feedbackEl.classList.remove('correct', 'wrong');
            return;
        }

        if (userAnswer === this.currentAnswer) {
            this.correct++;
            this.score += 10;
            this.answerEl.classList.add('correct');
            this.answerEl.classList.remove('wrong');
            this.feedbackEl.textContent = '✓ Correct! Great job!';
            this.feedbackEl.classList.add('correct');
            this.feedbackEl.classList.remove('wrong');
        } else {
            this.wrong++;
            this.answerEl.classList.add('wrong');
            this.answerEl.classList.remove('correct');
            this.feedbackEl.textContent = `✗ Wrong! The correct answer is ${this.currentAnswer}`;
            this.feedbackEl.classList.add('wrong');
            this.feedbackEl.classList.remove('correct');
        }

        this.updateStats();
        
        // Auto-generate new question after 2 seconds
        setTimeout(() => {
            this.generateQuestion();
        }, 2000);
    }

    updateStats() {
        this.scoreEl.textContent = this.score;
        this.correctEl.textContent = this.correct;
        this.wrongEl.textContent = this.wrong;
    }

    resetScore() {
        if (confirm('Are you sure you want to reset your score?')) {
            this.score = 0;
            this.correct = 0;
            this.wrong = 0;
            this.updateStats();
            this.generateQuestion();
        }
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new MathApp();
});

