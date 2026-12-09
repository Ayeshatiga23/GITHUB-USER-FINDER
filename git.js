let usernameInput = document.querySelector("#username-input");
let searchBtn = document.querySelector("#search-btn");
let profileCard = document.querySelector("#profile-card");
let errorMessage = document.querySelector("#error-message");

let avatar = document.querySelector("#avatar");
let nameDisplay = document.querySelector("#name");
let bio = document.querySelector("#bio");
let followers = document.querySelector("#followers");
let following = document.querySelector("#following");
let repos = document.querySelector("#repos");
let profileLink = document.querySelector("#profile-link");



searchBtn.addEventListener("click", async function() {
    
    let username = usernameInput.value.trim();
    if (username === "") return;
    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";
    try {
        let response = await fetch(`https://api.github.com/users/${username}`);
       
        if (!response.ok) {
            throw new Error("User not found");
        }

        let data = await response.json();
        
        avatar.src = data.avatar_url;
        nameDisplay.textContent = data.name || data.login;
        bio.textContent = data.bio || "No bio available for this user.";
        followers.textContent = data.followers;
        following.textContent = data.following;
        repos.textContent = data.public_repos;
        profileLink.href = data.html_url;

        profileCard.classList.remove("hidden");
        errorMessage.classList.add("hidden");

    } catch (error) {
        profileCard.classList.add("hidden");
        errorMessage.textContent = "User not found! Please try another username.";
        errorMessage.classList.remove("hidden");
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
});