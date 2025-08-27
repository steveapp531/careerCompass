document.addEventListener("DOMContentLoaded", function () {
    // --- CONFIGURATION ---
  const WEB3FORMS_ACCESS_KEY = "cf04be3c-60fb-46c4-a2b6-42e48d38d379";

  // --- USER DATA STORAGE ---
  let userData = {};

  // --- SURVEY DATA ---
  const surveyData = [
    {
      title: "Interest & Passion",
      description:
        "This measures your intrinsic motivation and enjoyment for the work itself.",
      color: "text-blue-700",
      questions: [
        "The day-to-day tasks and responsibilities of this job seem genuinely interesting to me.",
        "I am passionate about the industry or field this career is in.",
        "This career aligns with my personal hobbies or things I enjoy doing in my free time.",
        "The work feels meaningful and purposeful to me.",
        "I can see myself enthusiastically talking to others about my work.",
      ],
    },
    {
      title: "Skills & Strengths Alignment",
      description:
        "This measures how well the career utilizes your natural talents and developed skills.",
      color: "text-teal-700",
      questions: [
        "This career plays to my natural strengths and abilities.",
        "I already possess most of the core hard skills (technical, software, etc.) required for entry.",
        "I am confident I can develop or learn any skills I currently lack for this role.",
        "The required tasks are challenging in a way that feels stimulating, not overwhelming.",
        "My personality and soft skills (e.g., communication, teamwork) are a good match for this career's culture.",
      ],
    },
    {
      title: "Lifestyle & Well-being",
      description:
        "This measures the impact this career will have on your overall quality of life.",
      color: "text-green-700",
      questions: [
        "The typical work-life balance in this career is acceptable to me.",
        "The common work stressors associated with this job are manageable for my personality.",
        "The physical work environment (e.g., office, remote, outdoors) is one I would thrive in.",
        "This career will allow me to live in a location where I want to live.",
        "The typical schedule and hours would not negatively impact my personal relationships or health.",
      ],
    },
    {
      title: "Values & Culture Fit",
      description:
        "This measures the alignment between the career's common environment and your core values.",
      color: "text-yellow-700",
      questions: [
        "The values of this industry/profession (e.g., innovation, service, integrity) align with my personal values.",
        "The culture in most workplaces for this career seems like one where I would fit in.",
        "I respect and would be proud of the title and the work associated with this career.",
        "This career offers a sense of community and camaraderie I desire.",
        "I would feel comfortable with the typical dress code and professional expectations.",
      ],
    },
    {
      title: "Practicalities & Logistics",
      description:
        "This measures the realistic feasibility of pursuing this path.",
      color: "text-red-700",
      questions: [
        "The financial compensation (starting and long-term) is sufficient for my desired lifestyle.",
        "The job market for this career is strong, with good availability of positions.",
        "The path to entry (e.g., education, training, certification) is feasible for me in terms of time and cost.",
        "I am willing to commit to the ongoing learning or professional development required to stay relevant.",
        "The long-term job security and stability in this field are acceptable to me.",
      ],
    },
    {
      title: "Long-Term Growth",
      description:
        "This measures the future potential and opportunities the career offers.",
      color: "text-indigo-700",
      questions: [
        "This career offers a clear path for advancement and promotion.",
        "There are multiple avenues and specializations I could pursue within this field if I wanted a change.",
        "The skills I gain in this career are valuable and transferable to other industries if needed.",
        "This career is likely to remain relevant and in-demand in the future (e.g., automation-resistant).",
        "I can envision myself still being engaged in this career in 10+ years.",
      ],
    },
  ];

  // --- DOM ELEMENTS ---
  const userInfoSection = document.getElementById("userInfoSection");
  const userInfoForm = document.getElementById("userInfoForm");
  const progressContainer = document.getElementById("progressContainer");
  const mainContent = document.getElementById("mainContent");
  const form = document.getElementById("surveyForm");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");
  const resultsSection = document.getElementById("resultsSection");
  const careerDisplay = document.getElementById("careerDisplay");

  let totalQuestions = 0;

  // --- USER INFO FORM HANDLER ---
  userInfoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    userData = {
      firstName: document.getElementById("firstName").value.trim(),
      lastName: document.getElementById("lastName").value.trim(),
      email: document.getElementById("email").value.trim(),
      careerInterest: document.getElementById("careerInterest").value.trim(),
    };

    careerDisplay.textContent = userData.careerInterest;
    userInfoSection.classList.add("hidden");
    progressContainer.classList.remove("hidden");
    mainContent.classList.remove("hidden");
    buildForm();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // --- BUILD THE FORM DYNAMICALLY ---
  function buildForm() {
    let questionCounter = 1;
    surveyData.forEach((section) => {
      const sectionDiv = document.createElement("div");
      sectionDiv.className =
        "section-card bg-white rounded-lg shadow-lg p-6 mb-6";

      let questionsHTML = "";
      section.questions.forEach((questionText) => {
        questionsHTML += `
                    <div class="question-block">
                        <p class="font-medium mb-3">${questionCounter}. ${questionText}</p>
                        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
                            ${[1, 2, 3, 4, 5]
                              .map(
                                (val) => `
                                <label class="radio-option cursor-pointer">
                                    <input type="radio" name="q${questionCounter}" value="${val}" class="sr-only" required>
                                    <div class="radio-option-label text-center p-3 rounded-lg hover:bg-gray-50">${val}</div>
                                </label>
                            `
                              )
                              .join("")}
                        </div>
                    </div>
                `;
        questionCounter++;
      });

      sectionDiv.innerHTML = `
                <h3 class="text-xl font-semibold mb-2 ${section.color}">${section.title}</h3>
                <p class="text-gray-600 mb-6">${section.description}</p>
                <div class="space-y-6">${questionsHTML}</div>
            `;
      form.appendChild(sectionDiv);
    });
    totalQuestions = questionCounter - 1;
  }

  // --- UPDATE PROGRESS BAR ---
  function updateProgress() {
    const checkedRadios = form.querySelectorAll('input[type="radio"]:checked');
    const answeredCount = checkedRadios.length;
    const progressPercentage = (answeredCount / totalQuestions) * 100;

    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `${answeredCount} of ${totalQuestions} questions`;
  }

  // --- SUBMIT TO WEB3FORMS ---
  async function submitToWeb3Forms(surveyResults) {
    try {
      const currentDate = new Date().toLocaleString();

      // Submit to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          // Web3Forms configuration
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Career Assessment Results: ${surveyResults.careerInterest} - ${surveyResults.firstName}`,
          from_name: "CareerCompass",
          to: surveyResults.email,
          cc: "steveapp531@gmail.com",

          // User data (visible in Web3Forms dashboard)
          "Full Name": `${surveyResults.firstName} ${surveyResults.lastName}`,
          Email: surveyResults.email,
          "Career Interest": surveyResults.careerInterest,
          "Total Score": `${surveyResults.totalScore}/150`,
          "Result Category": surveyResults.resultCategory,
          "Date Submitted": currentDate,

          // Section scores
          "Interest & Passion Score": `${surveyResults.sectionScores[0]}/25`,
          "Skills & Strengths Score": `${surveyResults.sectionScores[1]}/25`,
          "Lifestyle & Well-being Score": `${surveyResults.sectionScores[2]}/25`,
          "Values & Culture Score": `${surveyResults.sectionScores[3]}/25`,
          "Practicalities & Logistics Score": `${surveyResults.sectionScores[4]}/25`,
          "Long-Term Growth Score": `${surveyResults.sectionScores[5]}/25`,

          // Raw section scores for analysis
          "Section Scores (Raw)": surveyResults.sectionScores.join(","),

          // Feedback
          "Personalized Feedback": surveyResults.personalizedFeedback,

          // Standard message field
        //   message: `Career assessment completed for ${surveyResults.careerInterest}. Total Score: ${surveyResults.totalScore}/150. Result: ${surveyResults.resultCategory}.`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log("Survey submitted successfully to Web3Forms");
        return {
          success: true,
          message: "Survey submitted successfully!",
        };
      } else {
        throw new Error(result.message || "Failed to submit survey");
      }
    } catch (error) {
      console.error("Error submitting to Web3Forms:", error);
      throw error;
    }
  }

  // --- PERSONALIZED FEEDBACK FUNCTION ---
  function getPersonalizedFeedback(grandTotal, userData) {
    let resultClass, resultTitle, resultText, resultEmoji;

    if (grandTotal >= 120) {
      resultClass = "green-light";
      resultTitle = "Strong Green Light";
      resultEmoji = "🟢";
      resultText = `${userData.firstName}, excellent news! Your interest in ${userData.careerInterest} appears to be an outstanding match. This career path aligns beautifully with your passions, skills, and practical needs. I highly recommend diving deeper into ${userData.careerInterest} through networking, informational interviews, or additional research. You're on the right track!`;
    } else if (grandTotal >= 90) {
      resultClass = "yellow-light";
      resultTitle = "Cautious Yellow Light";
      resultEmoji = "🟡";
      resultText = `${userData.firstName}, your assessment shows that ${userData.careerInterest} has potential, but there are some important areas to consider. Look at your lower-scoring sections below - these represent areas where you might need to do more research, develop new skills, or reflect on whether this path truly aligns with your values. Don't give up on ${userData.careerInterest} yet, but dig deeper into these concerns.`;
    } else {
      resultClass = "red-light";
      resultTitle = "Potential Red Light";
      resultEmoji = "🔴";
      resultText = `${userData.firstName}, based on this assessment, ${userData.careerInterest} seems to have significant misalignments with your interests, skills, or lifestyle needs. This doesn't mean you should completely abandon the idea, but it suggests you should carefully examine what drew you to this career initially. Consider exploring related fields or addressing the fundamental concerns highlighted in your lowest-scoring areas.`;
    }

    return {
      resultClass,
      resultTitle: `${resultTitle} ${resultEmoji}`,
      resultText,
      resultEmoji,
    };
  }

  // --- CALCULATE AND DISPLAY RESULTS ---
  async function displayResults(event) {
    event.preventDefault();

    // Validation
    const answeredCount = form.querySelectorAll(
      'input[type="radio"]:checked'
    ).length;
    if (answeredCount < totalQuestions) {
      alert("Please answer all questions before submitting.");
      return;
    }

    // Show loading
    const submitButton = document.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = "Processing Results...";
    submitButton.disabled = true;

    try {
      // Calculate scores
      let grandTotal = 0;
      let sectionScores = [];
      let questionCounter = 1;

      surveyData.forEach((section) => {
        let sectionTotal = 0;
        for (let i = 0; i < section.questions.length; i++) {
          const radioValue = form.querySelector(
            `input[name="q${questionCounter}"]:checked`
          ).value;
          sectionTotal += parseInt(radioValue);
          questionCounter++;
        }
        grandTotal += sectionTotal;
        sectionScores.push(sectionTotal);
      });

      // Get personalized feedback
      const feedback = getPersonalizedFeedback(grandTotal, userData);

      // Prepare survey results
      const surveyResults = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        careerInterest: userData.careerInterest,
        totalScore: grandTotal,
        resultCategory: feedback.resultTitle,
        resultEmoji: feedback.resultEmoji,
        sectionScores: sectionScores,
        personalizedFeedback: feedback.resultText,
        timestamp: new Date().toISOString(),
      };

      // Submit to Web3Forms
      const submitResult = await submitToWeb3Forms(surveyResults);
      console.log("Submit result:", submitResult);

      // Show results
      showResults(surveyResults, feedback, submitResult.success);
    } catch (error) {
      console.error("Error processing results:", error);

      // Still show results even if submission failed
      const grandTotal = calculateGrandTotal();
      const feedback = getPersonalizedFeedback(grandTotal, userData);
      const surveyResults = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        careerInterest: userData.careerInterest,
        totalScore: grandTotal,
        resultCategory: feedback.resultTitle,
        resultEmoji: feedback.resultEmoji,
        sectionScores: calculateSectionScores(),
        personalizedFeedback: feedback.resultText,
      };

      showResults(surveyResults, feedback, false);
    } finally {
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }
  }

  // Helper functions for error case
  function calculateGrandTotal() {
    let total = 0;
    let questionCounter = 1;
    surveyData.forEach((section) => {
      for (let i = 0; i < section.questions.length; i++) {
        const radioValue = form.querySelector(
          `input[name="q${questionCounter}"]:checked`
        ).value;
        total += parseInt(radioValue);
        questionCounter++;
      }
    });
    return total;
  }

  function calculateSectionScores() {
    let scores = [];
    let questionCounter = 1;
    surveyData.forEach((section) => {
      let sectionTotal = 0;
      for (let i = 0; i < section.questions.length; i++) {
        const radioValue = form.querySelector(
          `input[name="q${questionCounter}"]:checked`
        ).value;
        sectionTotal += parseInt(radioValue);
        questionCounter++;
      }
      scores.push(sectionTotal);
    });
    return scores;
  }

  // --- SHOW RESULTS ---
  function showResults(surveyResults, feedback, dataSubmitted) {
    // Find strongest and weakest sections
    const sectionTitles = surveyData.map((s) => s.title);
    const scoredSections = surveyResults.sectionScores.map((score, index) => ({
      title: sectionTitles[index],
      score: score,
      color: surveyData[index].color,
    }));

    const sortedScores = [...scoredSections].sort((a, b) => a.score - b.score);
    const weakestSection = sortedScores[0];
    const strongestSection = sortedScores[sortedScores.length - 1];

    // Generate results HTML
    resultsSection.innerHTML = `
            <div class="result-card bg-white rounded-lg shadow-2xl overflow-hidden">
                <div class="${feedback.resultClass} text-white p-8 text-center">
                    <h2 class="text-3xl font-bold mb-2">${userData.firstName}, Your Score: ${surveyResults.totalScore}/150</h2>
                    <h3 class="text-xl font-semibold mb-2">${userData.careerInterest} Assessment</h3>
                    <p class="text-xl font-semibold opacity-90">${feedback.resultTitle}</p>
                </div>
                <div class="p-8">
                    <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6">
                        <h4 class="font-bold text-blue-800 text-lg mb-2">🎉 Assessment Complete!</h4>
                        <p class="text-blue-700">Your personalized career evaluation results are ready. Review your scores and recommendations below.</p>
                    </div>
                    
                    <p class="text-gray-700 text-base mb-6">${feedback.resultText}</p>
                    
                    <h3 class="text-xl font-semibold mb-4 text-gray-800">Your ${userData.careerInterest} Score Breakdown</h3>
                    <div class="space-y-3 mb-6">
                        ${scoredSections
                          .map(
                            (s) => `
                            <div class="flex items-center">
                                <span class="w-1/2 font-medium ${s.color}">${s.title}</span>
                                <div class="w-1/2 bg-gray-200 rounded-full h-4">
                                    <div class="bg-gradient-to-r from-blue-400 to-teal-500 h-4 rounded-full text-xs text-white flex items-center justify-center font-bold" style="width: ${(s.score / 25) * 100}%">${s.score}/25</div>
                                </div>
                            </div>
                        `
                          )
                          .join("")}
                    </div>

                    <div class="grid md:grid-cols-2 gap-6 text-center mb-6">
                        <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                            <h4 class="font-bold text-green-800 text-lg">Your Strongest Area 💪</h4>
                             <p class="text-green-700">${strongestSection.title} (${strongestSection.score}/25)</p>
                        </div>
                        <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                            <h4 class="font-bold text-red-800 text-lg">Area for Reflection 🤔</h4>
                            <p class="text-red-700">${weakestSection.title} (${weakestSection.score}/25)</p>
                        </div>
                    </div>

                    <div class="bg-blue-50 p-6 rounded-lg border border-blue-200 mb-6">
                        <h4 class="font-bold text-blue-800 text-lg mb-2">What's Next, ${userData.firstName}?</h4>
                        <p class="text-blue-700">Consider researching professionals currently working in ${userData.careerInterest}, exploring related career paths, or focusing on strengthening your weakest area: ${weakestSection.title}.</p>
                    </div>

                    <div class="mt-8 text-center">
                        <button id="retakeSurvey" class="bg-gray-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-gray-700 transition-colors">
                            Evaluate Another Career
                        </button>
                    </div>
                </div>
            </div>
        `;

    // Show results and hide form
    mainContent.classList.add("hidden");
    progressContainer.classList.add("hidden");
    resultsSection.classList.remove("hidden");
    window.scrollTo(0, 0);

    // Add event listener for retake button
    document.getElementById("retakeSurvey").addEventListener("click", () => {
      location.reload();
    });
  }

  // --- EVENT LISTENERS ---
  form.addEventListener("input", updateProgress);
  form.addEventListener("submit", displayResults);
});