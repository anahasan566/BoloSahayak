
const transcript = document.getElementById("transcript");
const guidance = document.getElementById("guidance");
const languageSelect = document.getElementById("languageSelect");

const guidanceData = [
  {
    keywords: ["scholarship", "student", "छात्रवृत्ति", "स्कॉलरशिप"],
    title: "Scholarship guidance",
    steps: [
      "Identify the scholarship that matches your course and eligibility.",
      "Check application dates and eligibility on the official portal.",
      "Keep your academic documents and required certificates ready.",
      "Complete the application on the official portal.",
      "Save your application number."
    ]
  },
  {
    keywords: ["pension", "वृद्धावस्था", "पेंशन"],
    title: "Pension guidance",
    steps: [
      "Identify the pension scheme you may qualify for.",
      "Check age and eligibility requirements on the official portal.",
      "Check which documents are required.",
      "Apply through the authorised government service."
    ]
  },
  {
    keywords: ["ration", "राशन"],
    title: "Ration card guidance",
    steps: [
      "Check your state's ration card application process.",
      "Review the eligibility requirements.",
      "Keep required identity and address documents ready.",
      "Apply through the official state portal or authorised office."
    ]
  },
  {
    keywords: ["aadhaar", "आधार", "certificate", "दस्तावेज"],
    title: "Document guidance",
    steps: [
      "Identify the document or certificate you need.",
      "Check the required documents on the official portal.",
      "Visit the authorised service centre or government portal.",
      "Keep your acknowledgement number safely."
    ]
  }
];

function showGuidance() {
  const question = transcript.value.trim().toLowerCase();

  guidance.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent = "Your guidance";
  guidance.appendChild(heading);

  if (!question) {
    guidance.append("Please enter or speak a question first.");
    return;
  }

  const match = guidanceData.find(item =>
    item.keywords.some(keyword => question.includes(keyword))
  );

  const title = document.createElement("h4");
  title.textContent = match ? match.title : "General guidance";
  guidance.appendChild(title);

  const steps = match ? match.steps : [
    "Describe the government service you need.",
    "Check eligibility and required documents.",
    "Visit the relevant official government portal.",
    "Follow instructions from the authorised service."
  ];

  const list = document.createElement("ol");

  steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    list.appendChild(li);
  });

  guidance.appendChild(list);

  const note = document.createElement("p");
  note.textContent =
    "This is sample guidance only. Confirm current rules through official government sources.";
  guidance.appendChild(note);
}

document.getElementById("getGuidanceButton")
  .addEventListener("click", showGuidance);

document.getElementById("resetButton")
  .addEventListener("click", () => {
    transcript.value = "";
    guidance.innerHTML =
      "<h3>Your guidance</h3><p>Your answer will appear here.</p>";
    window.speechSynthesis.cancel();
  });

document.getElementById("readAloudButton")
  .addEventListener("click", () => {
    const text = guidance.innerText;

    if (!text || text.includes("Your answer will appear here")) {
      alert("Please get guidance first.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = languageSelect.value;
    window.speechSynthesis.speak(speech);
  });

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const voiceButton = document.getElementById("voiceButton");

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  voiceButton.addEventListener("click", () => {
    recognition.lang = languageSelect.value;
    recognition.start();
  });

  recognition.onresult = event => {
    transcript.value = event.results[0][0].transcript;
  };

  recognition.onerror = () => {
    alert("Voice recognition unavailable. Please type your question.");
  };
} else {
  voiceButton.addEventListener("click", () => {
    alert("Voice recognition is not supported. Please type your question.");
  });
}
