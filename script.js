document.addEventListener("DOMContentLoaded", function() {
  // fetching all the data so that we can add js code
  const searchButton = document.getElementById("fetchBtn");
  const usernameInput = document.getElementById("username");
  const statsContainer = document.querySelector(".card-container");
  const easyProgressCircle = document.querySelector(".easy-progress");
  const mediumProgressCircle = document.querySelector(".medium-progress");
  const hardProgressCircle = document.querySelector(".hard-progress");
  const easyLabel = document.getElementById("easy-level");
  const mediumLabel = document.getElementById("medium-level");
  const hardLabel = document.getElementById("hard-level");

  function validateUsername(username) {
    if (username.trim() === "") {
      alert("Please enter a valid username");
      return false;
    }
    const regex = /^[a-zA-Z0-9_-]{3,20}$/;
    const isMatching = regex.test(username);
    if (!isMatching) {
      alert("Invalid username");
      return false;
    }
    return true;
  }

  function displayUserData(data) {
    const totalHardQues = data.totalHard;
    const totalMediumQues = data.totalMedium;
    const totalEasyQues = data.totalEasy;
    const easySolved = data.easySolved;
    const mediumSolved = data.mediumSolved;
    const hardSolved = data.hardSolved;

    updateProgressCircle(easySolved, totalEasyQues, easyLabel, easyProgressCircle);
    updateProgressCircle(mediumSolved, totalMediumQues, mediumLabel, mediumProgressCircle);
    updateProgressCircle(hardSolved, totalHardQues, hardLabel, hardProgressCircle);

const cardData = [
    {label: "Total Problems Solved", value: data.totalSolved},
    {label: "Acceptance Rate", value: data.acceptanceRate + "%"},
    {label: "Ranking", value: data.ranking},
    {label: "Contributions", value: data.contributionPoints},

  ]

console.log("card Data: ",cardData);

statsContainer.innerHTML= cardData.map(item=>
    `<div class="card">
        <h3>${item.label}</h3>
        <p>${item.value}</p>
    </div>`
).join('');
  }


function updateProgressCircle(solved, total, label, circle) {
    const progressPercentage = (solved/total)*100;
    circle.style.setProperty("--progress-degree", `${progressPercentage}%`);
    
    // Get the difficulty name from the current text
    const currentText = label.querySelector('p').textContent;
    const difficultyName = currentText.includes('Easy') ? 'Easy' : 
                          currentText.includes('Medium') ? 'Medium' : 'Hard';
    
    // Set text with ratio above and difficulty below
    label.querySelector('p').textContent = `${solved}/${total}\n${difficultyName}`;
}

  async function fetchUserDetails(username) {
    const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
    try {
      searchButton.textContent = "Searching...";
      searchButton.disabled = true;
   

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      console.log("Logging data:", data);
      displayUserData(data);
    } catch (error) {
      statsContainer.innerHTML = `<p>no data found</p>`;
      console.error("Error fetching user details:", error);
    } finally {
      searchButton.textContent = "Fetch Stats";
      searchButton.disabled = false;
     
    }
  }

  searchButton.addEventListener("click", function() {
    const username = usernameInput.value;
    console.log("Logging into username: " + username);

    if (validateUsername(username)) {
      fetchUserDetails(username);
    }
  });
});