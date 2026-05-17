let currentStressType = "";

function login() {
  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("loginMessage");

  if (username === "sarah" && password === "1234") {
    showScreen("menuScreen");
  } else {
    message.textContent = "Invalid login. Try username: sarah and password: 1234.";
  }
}

function showScreen(screenId) {
  let screens = document.querySelectorAll(".screen");

  screens.forEach(function(screen) {
    screen.classList.add("hidden");
  });

  let selectedScreen = document.getElementById(screenId);

  if (selectedScreen) {
    selectedScreen.classList.remove("hidden");
  } else {
    alert("Screen not found: " + screenId);
  }
}

function logout() {
  showScreen("loginScreen");
}

function notAvailable() {
  alert("Guided Visualization is not functional in this demo.");
}

function toggleDarkMode() {
  let darkModeToggle = document.getElementById("darkModeToggle");

  if (darkModeToggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("darkMode", "enabled");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("darkMode", "disabled");
  }
}

function savePreference() {
  let preference = document.getElementById("soundPreference").value;
  localStorage.setItem("soundPreference", preference);

  document.getElementById("savedMessage").textContent =
    "Preference saved: " + preference;
}

function showStressScreen(type) {
  currentStressType = type;

  if (type === "pre") {
    document.getElementById("stressTitle").textContent = "Track Stress Level (Pre)";
  } else {
    document.getElementById("stressTitle").textContent = "Track Stress Level (Post)";
  }

  showScreen("stressScreen");
}

function updateStressValue() {
  let stressRange = document.getElementById("stressRange");
  document.getElementById("stressValue").textContent = stressRange.value;
}

function logStress() {

  let resultScreen = document.getElementById("stressResultScreen");

  if (currentStressType === "pre") {

    document.getElementById("stressResultMessage").textContent =
      "Let's Get Zen";

    resultScreen.classList.remove("battle-mode");
    resultScreen.classList.add("zen-mode");

  } else {

    document.getElementById("stressResultMessage").textContent =
      "Ready for a Zen Battle";

    resultScreen.classList.remove("zen-mode");
    resultScreen.classList.add("battle-mode");
  }

  /* RESET SLIDER BACK TO 1 */

  document.getElementById("stressRange").value = 1;

  document.getElementById("stressValue").textContent = 1;

  showScreen("stressResultScreen");
}

function openMusicPlayer(title, fileName, icon) {
  document.getElementById("musicTitle").textContent = title;
  document.getElementById("musicIcon").textContent = icon;

  let musicPlayer = document.getElementById("musicPlayer");
  let musicSource = document.getElementById("musicSource");

  musicSource.src = fileName;
  musicPlayer.load();

  showScreen("musicScreen");
}

function showBreakdown(timeRange, average, music, breathing, visual) {
  document.getElementById("breakdownTitle").textContent =
    timeRange + " Stress Reduction Breakdown";

  document.getElementById("musicBreakdown").textContent = music;
  document.getElementById("breathingBreakdown").textContent = breathing;
  document.getElementById("visualBreakdown").textContent = visual;

  showScreen("stressBreakdownScreen");
}

window.onload = function() {
  showScreen("loginScreen");

  let savedDarkMode = localStorage.getItem("darkMode");
  let savedPreference = localStorage.getItem("soundPreference");

  let darkModeToggle = document.getElementById("darkModeToggle");
  let soundPreference = document.getElementById("soundPreference");

  if (savedDarkMode === "enabled") {
    document.body.classList.add("dark-mode");

    if (darkModeToggle) {
      darkModeToggle.checked = true;
    }
  }

  if (savedPreference && soundPreference) {
    soundPreference.value = savedPreference;
  }
};
