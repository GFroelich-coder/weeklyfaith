/* Tap-to-answer trivia. Questions live in a JSON block on the week page. */
(function () {
  "use strict";

  function letter(index) {
    return String.fromCharCode(65 + index);
  }

  function fisherYates(list) {
    var i, j, swap;
    for (i = list.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      swap = list[i];
      list[i] = list[j];
      list[j] = swap;
    }
    return list;
  }

  /* Shuffle once per page load. The correct choice is tracked by identity, not by its old slot. */
  function shuffleQuestion(question) {
    var marked = question.options.map(function (text, optionIndex) {
      return { text: text, correct: optionIndex === question.answer };
    });
    fisherYates(marked);
    var answer = 0;
    var options = marked.map(function (item, optionIndex) {
      if (item.correct) answer = optionIndex;
      return item.text;
    });
    return {
      prompt: question.prompt,
      options: options,
      answer: answer,
      explanation: question.explanation,
      cite: question.cite
    };
  }

  function closingWords(score, total) {
    var pct = Math.round((score / total) * 100);
    if (pct === 100) return "Perfect score. You clearly spent time with the readings.";
    if (pct >= 75) return "Well done. A strong grasp of this Sunday's readings.";
    if (pct >= 50) return "Good effort. Read the readings once more before Sunday and try again.";
    return "A good reason to open the readings again. Give it another round.";
  }

  function init(root) {
    if (root.getAttribute("data-trivia-ready") === "true") return;
    var jsonEl = root.querySelector("[data-trivia-json]");
    var mount = root.querySelector("[data-trivia-mount]");
    var live = root.querySelector("[data-trivia-live]");
    if (!jsonEl || !mount) return;

    var questions;
    try {
      questions = JSON.parse(jsonEl.textContent);
    } catch (err) {
      mount.textContent = "The questions could not be loaded.";
      return;
    }
    if (!Array.isArray(questions) || !questions.length) {
      mount.textContent = "The questions could not be loaded.";
      return;
    }

    questions = questions.map(shuffleQuestion);
    root.setAttribute("data-trivia-ready", "true");

    var index = 0;
    var picked = null;
    var score = 0;
    var finished = false;

    function announce(text) {
      if (!live) return;
      live.textContent = "";
      window.setTimeout(function () {
        live.textContent = text;
      }, 30);
    }

    function render() {
      mount.replaceChildren();

      if (finished) {
        var done = document.createElement("div");
        done.className = "trivia-done";
        var scoreEl = document.createElement("p");
        scoreEl.className = "trivia-score";
        scoreEl.textContent = score + " of " + questions.length + " correct";
        var word = document.createElement("p");
        word.textContent = closingWords(score, questions.length);
        var again = document.createElement("button");
        again.type = "button";
        again.className = "btn";
        again.textContent = "Play again";
        again.addEventListener("click", function () {
          index = 0;
          picked = null;
          score = 0;
          finished = false;
          announce("");
          render();
          var prompt = mount.querySelector(".trivia-prompt");
          if (prompt) prompt.focus();
        });
        done.append(scoreEl, word, again);
        mount.append(done);
        announce(scoreEl.textContent + ". " + word.textContent);
        return;
      }

      var question = questions[index];
      var answered = picked !== null;

      var status = document.createElement("p");
      status.className = "trivia-status";
      var count = document.createElement("span");
      count.textContent = "Question " + (index + 1) + " of " + questions.length;
      var scoreLine = document.createElement("span");
      scoreLine.textContent = "Score: " + score;
      status.append(count, scoreLine);

      var bar = document.createElement("div");
      bar.className = "trivia-bar";
      bar.setAttribute("aria-hidden", "true");
      var fill = document.createElement("span");
      fill.style.width = ((index + 1) / questions.length * 100) + "%";
      bar.append(fill);

      var prompt = document.createElement("p");
      prompt.className = "trivia-prompt";
      prompt.id = "trivia-prompt";
      prompt.tabIndex = -1;
      prompt.textContent = question.prompt;

      var group = document.createElement("div");
      group.className = "trivia-options";
      group.setAttribute("role", "group");
      group.setAttribute("aria-labelledby", "trivia-prompt");

      question.options.forEach(function (option, optionIndex) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "trivia-option";
        var isCorrect = optionIndex === question.answer;
        var isPicked = picked === optionIndex;
        if (answered && isCorrect) button.classList.add("is-correct");
        if (answered && isPicked && !isCorrect) button.classList.add("is-wrong");
        if (answered) button.disabled = true;

        var label = document.createElement("span");
        label.textContent = letter(optionIndex) + ". " + option;
        button.append(label);

        if (answered && isCorrect) {
          var correctMark = document.createElement("span");
          correctMark.className = "trivia-mark";
          correctMark.textContent = "Correct answer";
          button.append(correctMark);
        } else if (answered && isPicked) {
          var wrongMark = document.createElement("span");
          wrongMark.className = "trivia-mark";
          wrongMark.textContent = "Your answer";
          button.append(wrongMark);
        }

        button.addEventListener("click", function () {
          if (picked !== null) return;
          picked = optionIndex;
          if (optionIndex === question.answer) score += 1;
          render();
          var right = optionIndex === question.answer;
          announce((right ? "Right! " : "Not quite. ") + question.explanation + " " + question.cite);
        });

        group.append(button);
      });

      var feedback = document.createElement("div");
      feedback.className = "trivia-feedback";
      if (answered) {
        var right = picked === question.answer;
        feedback.classList.add(right ? "is-correct" : "is-wrong");
        var verdict = document.createElement("p");
        verdict.className = "trivia-verdict";
        verdict.textContent = right ? "Right!" : "Not quite.";
        var explanation = document.createElement("p");
        explanation.textContent = question.explanation;
        var cite = document.createElement("p");
        cite.className = "trivia-cite";
        cite.textContent = question.cite;
        feedback.append(verdict, explanation, cite);
      }

      var actions = document.createElement("div");
      actions.className = "trivia-actions";
      var next = document.createElement("button");
      next.type = "button";
      next.className = "btn";
      var last = index + 1 >= questions.length;
      next.textContent = last ? "See score" : "Next question";
      next.disabled = !answered;
      next.addEventListener("click", function () {
        if (picked === null) return;
        if (last) {
          finished = true;
          render();
          return;
        }
        index += 1;
        picked = null;
        announce("");
        render();
        var nextPrompt = mount.querySelector(".trivia-prompt");
        if (nextPrompt) nextPrompt.focus();
      });

      var reset = document.createElement("button");
      reset.type = "button";
      reset.className = "btn btn-ghost";
      reset.textContent = "Reset";
      reset.addEventListener("click", function () {
        index = 0;
        picked = null;
        score = 0;
        finished = false;
        announce("");
        render();
        var nextPrompt = mount.querySelector(".trivia-prompt");
        if (nextPrompt) nextPrompt.focus();
      });

      actions.append(next, reset);
      mount.append(status, bar, prompt, group, feedback, actions);
    }

    render();
  }

  document.querySelectorAll("[data-trivia]").forEach(init);
})();
