// Math App JavaScript
class MathApp {
	constructor() {
		this.currentDifficulty = null;
		this.currentOperation = null;
		this.currentProblemsCount = null;
		this.problems = [];
		this.totalProblems = 9; // Default, will be updated based on selection
		this.correctAnswers = 0;

		this.initializeEventListeners();
	}

	initializeEventListeners() {
		// Problems count buttons
		document.querySelectorAll(".problems-btn").forEach((btn) => {
			btn.addEventListener("click", (e) => this.selectProblemsCount(e.target));
		});

		// Difficulty buttons
		document.querySelectorAll(".difficulty-btn").forEach((btn) => {
			btn.addEventListener("click", (e) => this.selectDifficulty(e.target));
		});

		// Operation buttons
		document.querySelectorAll(".operation-btn").forEach((btn) => {
			btn.addEventListener("click", (e) => this.selectOperation(e.target));
		});

		// Control buttons
		document.getElementById("check-all-btn").addEventListener("click", () => this.checkAllAnswers());
	}

	selectProblemsCount(button) {
		// Remove active class from all problems count buttons
		document.querySelectorAll(".problems-btn").forEach((btn) => {
			btn.classList.remove("active");
		});

		// Add active class to selected button
		button.classList.add("active");

		this.currentProblemsCount = parseInt(button.dataset.problems);
		this.totalProblems = this.currentProblemsCount;
		// Don't auto-generate problems - wait for user to click "New Problem Set"
	}

	selectDifficulty(button) {
		// Remove active class from all difficulty buttons
		document.querySelectorAll(".difficulty-btn").forEach((btn) => {
			btn.classList.remove("active");
		});

		// Add active class to selected button
		button.classList.add("active");

		this.currentDifficulty = parseInt(button.dataset.difficulty);
		// Don't auto-generate problems - wait for user to click "New Problem Set"
	}

	selectOperation(button) {
		// Remove active class from all operation buttons
		document.querySelectorAll(".operation-btn").forEach((btn) => {
			btn.classList.remove("active");
		});

		// Add active class to selected button
		button.classList.add("active");

		this.currentOperation = button.dataset.operation;
		// Don't auto-generate problems - wait for user to click "New Problem Set"
	}

	generateProblemSetIfReady() {
		if (this.currentDifficulty && this.currentOperation && this.currentProblemsCount) {
			this.generateNewProblemSet();
		}
	}

	generateNewProblemSet() {
		if (!this.currentDifficulty || !this.currentOperation || !this.currentProblemsCount) {
			// Show Bootstrap error alert directly
			const errorAlert = document.getElementById("error-alert");
			const errorMessage = document.getElementById("error-message");

			errorMessage.textContent = "Välj först antal problem, svårighetsgrad och räknesätt!";
			errorAlert.classList.remove("d-none");
			errorAlert.classList.add("show");

			// Auto-hide after 5 seconds
			setTimeout(() => {
				errorAlert.classList.remove("show");
				errorAlert.classList.add("d-none");
			}, 5000);

			return;
		}

		// Hide any previous error alerts
		this.hideAllAlerts();

		// Hide celebration bunny from previous round
		this.hideCelebrationBunny();

		this.problems = [];
		this.correctAnswers = 0;

		// Generate the specified number of problems
		for (let i = 0; i < this.totalProblems; i++) {
			const problem = this.createProblem();
			problem.id = i;
			problem.userAnswer = null;
			problem.isCorrect = null;
			this.problems.push(problem);
		}

		this.renderProblemsGrid();
		this.showProgressSection();
		this.updateProgress();

		// Clear any previous results and reset all validation states
		document.getElementById("result-display").classList.add("d-none");

		// Remove any validation styling from previous problem sets
		document.querySelectorAll(".card").forEach((card) => {
			card.classList.remove("border-success", "border-danger");
		});
	}

	renderProblemsGrid() {
		const grid = document.getElementById("problems-grid");
		grid.innerHTML = "";

		this.problems.forEach((problem, index) => {
			const card = document.createElement("div");

			card.innerHTML = `
                <div class="card h-100 shadow-sm problem-card" data-problem-id="${index}">
                    <div class="card-body card-minimal d-flex flex-column justify-content-center align-items-center text-center">
                        <div class="d-flex align-items-center justify-content-center mb-3">
                            <div class="problem-text text-primary mb-0 me-2">${problem.problemText}</div>
                            <span class="text-primary me-2 problem-text mb-0">=</span>
                            <input type="number" class="answer-input" 
                                   inputmode="numeric"
                                   id="answer-${index}">
                        </div>
                        <div class="result-indicator d-none" id="result-${index}"></div>
                    </div>
                </div>
            `;

			grid.appendChild(card);

			// Remove automatic validation - only validate when Check All is pressed
		});

		// Show the grid
		grid.classList.remove("d-none");
	}

	showProgressSection() {
		document.getElementById("initial-message").classList.add("d-none");
		document.getElementById("progress-section").classList.remove("d-none");
	}

	checkSingleAnswer(problemIndex) {
		const input = document.getElementById(`answer-${problemIndex}`);
		const userAnswer = parseInt(input.value);
		const problem = this.problems[problemIndex];

		if (isNaN(userAnswer) || userAnswer === "") {
			return false; // No answer provided
		}

		const resultDiv = document.getElementById(`result-${problemIndex}`);
		const card = document.querySelector(`[data-problem-id="${problemIndex}"]`);

		// Reset previous validation state
		if (problem.isCorrect !== null) {
			// Remove previous styling
			card.classList.remove("border-success", "border-danger");
			// Don't subtract from correctAnswers here - we'll recalculate in checkAllAnswers
		}

		problem.userAnswer = userAnswer;
		problem.isCorrect = userAnswer === problem.answer;

		if (problem.isCorrect) {
			resultDiv.innerHTML = '<i class="fas fa-check text-success"></i> Rätt!';
			resultDiv.className = "result-indicator alert alert-success py-1";
			card.classList.add("border-success");
		} else {
			resultDiv.innerHTML = '<i class="fas fa-times text-danger"></i> Fel';
			resultDiv.className = "result-indicator alert alert-danger py-1";
			card.classList.add("border-danger");
		}

		resultDiv.classList.remove("d-none");
		return true; // Answer was validated
	}

	checkAllAnswers() {
		// Reset counters completely
		this.correctAnswers = 0;

		// Check all problems that have answers
		let checkedCount = 0;
		for (let i = 0; i < this.totalProblems; i++) {
			const input = document.getElementById(`answer-${i}`);
			if (input.value.trim() !== "") {
				const wasValidated = this.checkSingleAnswer(i);
				if (wasValidated) {
					checkedCount++;
					// Count correct answers
					if (this.problems[i].isCorrect) {
						this.correctAnswers++;
					}
				}
			}
		}

		// Update progress bar with correct answer count
		this.updateProgress();

		if (checkedCount > 0) {
			const answeredCount = this.problems.filter((p) => p.isCorrect !== null).length;
			if (answeredCount === this.totalProblems) {
				this.showCompletionMessage();
			}
		}
	}

	getIncorrectCount() {
		return this.problems.filter((p) => p.isCorrect === false).length;
	}

	updateProgress() {
		const correctCount = this.correctAnswers;
		const percentage = (correctCount / this.totalProblems) * 100;

		document.getElementById("progress-bar").style.width = `${percentage}%`;
		document.getElementById("progress-text").textContent = `${correctCount}/${this.totalProblems}`;

		// Always keep green color for correct answers
		document.getElementById("progress-bar").className = "progress-bar bg-success";
	}

	showCompletionMessage() {
		const score = this.correctAnswers;
		const total = this.totalProblems;

		let message, alertType;

		if (score === total) {
			message = `🐰 🎉 Perfekt! Du fick alla ${total} problem rätt! Utmärkt arbete! 🎉 🐰`;
			alertType = "success";
			// Show the large celebration bunny
			this.showCelebrationBunny();
		} else if (score >= total * 0.8) {
			message = `🌟 Bra jobbat! Du fick ${score} av ${total} problem rätt!`;
			alertType = "success";
		} else if (score >= total * 0.6) {
			message = `👍 Bra försök! Du fick ${score} av ${total} problem rätt. Fortsätt öva!`;
			alertType = "warning";
		} else {
			message = `💪 Fortsätt försöka! Du fick ${score} av ${total} problem rätt. Övning ger färdighet!`;
			alertType = "info";
		}

		this.showBootstrapAlert(message, alertType);
	}

	showCelebrationBunny() {
		const bunny = document.getElementById("celebration-bunny");
		bunny.style.display = "block";

		// Bunny stays visible until manually hidden (no auto-hide)
	}

	hideCelebrationBunny() {
		const bunny = document.getElementById("celebration-bunny");
		bunny.style.display = "none";
	}

	createProblem() {
		let num1, num2, answer, problemText;
		const difficulty = this.currentDifficulty;

		// Generate numbers based on difficulty - age-appropriate levels
		switch (difficulty) {
			case 1: // 7-year-olds: Simple single digit problems
				if (this.currentOperation === "multiplication") {
					num1 = this.randomInt(1, 5);
					num2 = this.randomInt(1, 5);
				} else if (this.currentOperation === "division") {
					num2 = this.randomInt(1, 5);
					answer = this.randomInt(1, 5);
					num1 = num2 * answer; // Ensure clean division
				} else {
					num1 = this.randomInt(1, 10);
					num2 = this.randomInt(1, 10);
				}
				break;
			case 2: // 8-year-olds: Numbers up to 20, basic multiplication tables
				if (this.currentOperation === "multiplication") {
					num1 = this.randomInt(1, 8);
					num2 = this.randomInt(1, 8);
				} else if (this.currentOperation === "division") {
					num2 = this.randomInt(1, 8);
					answer = this.randomInt(1, 8);
					num1 = num2 * answer;
				} else {
					num1 = this.randomInt(1, 20);
					num2 = this.randomInt(1, 20);
				}
				break;
			case 3: // 9-year-olds: Numbers up to 50, times tables up to 10
				if (this.currentOperation === "multiplication") {
					num1 = this.randomInt(1, 10);
					num2 = this.randomInt(1, 10);
				} else if (this.currentOperation === "division") {
					num2 = this.randomInt(1, 10);
					answer = this.randomInt(1, 10);
					num1 = num2 * answer;
				} else {
					num1 = this.randomInt(1, 50);
					num2 = this.randomInt(1, 50);
				}
				break;
			case 4: // 10-year-olds: Numbers up to 100, times tables up to 12
				if (this.currentOperation === "multiplication") {
					num1 = this.randomInt(1, 12);
					num2 = this.randomInt(1, 12);
				} else if (this.currentOperation === "division") {
					num2 = this.randomInt(1, 12);
					answer = this.randomInt(1, 12);
					num1 = num2 * answer;
				} else {
					num1 = this.randomInt(1, 100);
					num2 = this.randomInt(1, 100);
				}
				break;
			case 5: // 11-year-olds: Larger numbers, advanced problems
				if (this.currentOperation === "multiplication") {
					num1 = this.randomInt(1, 15);
					num2 = this.randomInt(1, 15);
				} else if (this.currentOperation === "division") {
					num2 = this.randomInt(1, 15);
					answer = this.randomInt(1, 15);
					num1 = num2 * answer;
				} else {
					num1 = this.randomInt(1, 150);
					num2 = this.randomInt(1, 150);
				}
				break;
		}

		// Adjust for subtraction to avoid negative results
		if (this.currentOperation === "subtraction" && num2 > num1) {
			[num1, num2] = [num2, num1];
		}

		// Calculate answer and create problem text
		switch (this.currentOperation) {
			case "addition":
				answer = num1 + num2;
				problemText = `${num1} + ${num2}`;
				break;
			case "subtraction":
				answer = num1 - num2;
				problemText = `${num1} - ${num2}`;
				break;
			case "multiplication":
				answer = num1 * num2;
				problemText = `${num1} × ${num2}`;
				break;
			case "division":
				// answer already calculated above for clean division
				problemText = `${num1} ÷ ${num2}`;
				break;
		}

		return { num1, num2, answer, problemText };
	}

	showBootstrapAlert(message, type) {
		// Hide all alerts first
		this.hideAllAlerts();

		let alertId, messageId, autoHideDelay;

		switch (type) {
			case "success":
				alertId = "success-alert";
				messageId = "success-message";
				autoHideDelay = null; // Don't auto-hide success messages
				break;
			case "warning":
				alertId = "error-alert";
				messageId = "error-message";
				autoHideDelay = 5000;
				break;
			case "info":
				alertId = "info-alert";
				messageId = "info-message";
				autoHideDelay = 6000;
				break;
			default:
				alertId = "error-alert";
				messageId = "error-message";
				autoHideDelay = 5000;
		}

		const alert = document.getElementById(alertId);
		const messageElement = document.getElementById(messageId);

		messageElement.textContent = message;
		alert.classList.remove("d-none");
		alert.classList.add("show");

		// Auto-hide after specified delay (except for success messages)
		if (autoHideDelay) {
			setTimeout(() => {
				this.hideAlert(alertId);
			}, autoHideDelay);
		}
	}

	hideAlert(alertId) {
		const alert = document.getElementById(alertId);
		alert.classList.remove("show");
		alert.classList.add("d-none");
	}

	hideAllAlerts() {
		this.hideAlert("error-alert");
		this.hideAlert("success-alert");
		this.hideAlert("info-alert");
	}

	showResult(message, type) {
		const resultDisplay = document.getElementById("result-display");
		resultDisplay.className = `alert alert-${type}`;
		resultDisplay.textContent = message;
		resultDisplay.classList.remove("d-none");
	}

	randomInt(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
}

// Initialize the app when the page loads
document.addEventListener("DOMContentLoaded", () => {
	window.mathApp = new MathApp();
});
