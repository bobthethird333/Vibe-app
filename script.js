//Vibe Profile Studio
//==============================================
//Step 1 - Variables and Saved Usernames List 
//==============================================

const savedHandles = [];
let selectedStyle = "classic";
let currentHandle = "";
const byId = (id) => document.getElementById(id);

//==============================================================
//Step 2 - Create Username: Paramaters, List, Loop, Selection
//==============================================================

function createUsername(nameParts, style) {
    let username = "";
    const pieces = [];
    for (let i = 0; i < nameParts.length; i++) {
        const cleanedName = nameParts[i].trim().toLowerCase();
        if (style === "initials") {
            pieces.push(cleanedName.slice(0, 1));
        } else if (style === "classic") {
            pieces.push(cleanedName.slice(0, 3));
        } else if (style === "mirror") {
            pieces.push(cleanedName.slice(0, 2));
        } else {
            pieces.push(cleanedName.slice(0, 3));
        }
    }

if (style === "mirror") {
    const base = pieces.join("");
    username = base + base.split("").reverse().join("");
} else if (style === "initials") {
    username = pieces.join("") + "vibe";
} else {
    username = pieces.join("");
}
return username;
}

//===================================
// Step 3 - Read Form Inputs
//===================================

function getNames() {
    return [byId("firstName").value.trim(), byId("lastName").value.trim()];
}

//===================================================
// Step 4 - Build Profile and Select Matching Images
//===================================================

function updateProfile() {
    const names = getNames();
    if (!names[0] || !names[1]) {
        currentHandle = "";
        byId("handleMessage").textContent = "Please enter both a first and last name.";
        return;
    }

currentHandle = createUsername(names, selectedStyle);
const firstName = names[0].toLowerCase();
const initials = (names[0][0] + names[1][0]).toUpperCase();
const bio = byId("bio").value.trim();

byId("previewName").textContent = names.join(" ");
byId("previewHandle").textContent = "@" + currentHandle;
byId("previewBio").textContent = bio || "Your story starts here. ⭐️";
byId("initialsDisplay").textContent = initials;

// Choose the phote and cover using the FIRST NAME
let profileImage = "";
let backgroundImage = "";
if (firstName === "jordan") {
    profileImage = "images/jordan.png";
    backgroundImage = "images/jordan-bg.png";
} else if (firstName === "maya") {
    profileImage = "images/maya.png";
    backgroundImage = "images/maya-bg.png";
}

const photo = byId("profilePhoto");
const avatarInitials = byId("avatarInitials");
const background = byId("profileBackground");

avatarInitials.textContent = initials;
if (profileImage) {
    photo.src = profileImage
    photo.alt = names[0] + " profile picture";
    photo.style.display = "block";
    avatarInitials.hidden = true;
} else {
    photo.removeAttribute("src");
    photo.style.display = "none";
    avatarInitials.hidden = false
}
background.style.backgroundImage = backgroundImage
  ? `linear-gradient(90deg, #21173455, #21173422), url("${backgroundImage}")`
  : "linear-gradient(120deg, #46336e, #20172f)";
  
byId("charCount").textContent = currentHandle.length;
byId("styleDisplay").textContent = selectedStyle[0].toUpperCase() + selectedStyle.slice(1);
byId("generatedHandle").textContent = "@" + currentHandle;
byId("handleMessage").textContent = "Profile created successfully!";
}

//===================================================
// Step 5 - Clean a string using slice
//===================================================

function cleanText () {
    const original = byId("dirtyText").value;
    if (original.length < 4) {
        byId("cleanResult").textContent = "Enter at least 4 characters";
        return;
    }
    byId("cleanResult").textContent = original.slice(2, -2) || "(empty string)";
}

//===================================================
// Step 6 - Display saved Usernames
//===================================================

function renderSavedHandles() {
    const list = byId("savedList");
    list.replaceChildren();
    byId("savedCount").textContent = savedHandles.length + " SAVED";
    if (savedHandles.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "Your saved usernames will appear here.";
        list.appendChild(empty);
        return;
    }
    for (let i = 0; i <savedHandles.length; i++) {
        const item = document.createElement("li");
        const label = document.createElement("span");
        const remove = document.createElement("button");
        label.textContent = "@" + savedHandles[i];
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            savedHandles.splice(i, 1);
            renderSavedHandles();
        });
        item.append(label, remove);
        list.appendChild(item);
    }
}

//===================================================
// Step 7 - Connect buttons and Controls
//===================================================

byId("buildProfile").addEventListener("click", updateProfile);
byId("generateHandle").addEventListener("click", updateProfile);
byId("bio").addEventListener("input", () => {
    byId("bioCount").textContent = byId("bio").value.length + " / 100";
});
for (const button of document.querySelectorAll(".style-option")) {
    button.addEventListener("click", () => {
        selectedStyle = button.dataset.style;
        for (const option of document.querySelectorAll(".style-option")) {
            const isSelected = option === button;
            option.classList.toggle("selected", isSelected);
            option.setAttribute("aria-pressed", String(isSelected));
        }
        updateProfile();
    });
}
//===================================================
// Step 8 - Save, remove, and clear usernames
//===================================================

byId("saveHandle").addEventListener("click", () => {
    if (!currentHandle) return;
    if (savedHandles.includes(currentHandle)) {
        byId("handleMessage").textContent = "This handle is already saved.";
        return;
    }
    savedHandles.push(currentHandle);
    renderSavedHandles();
    byId("handleMessage").textContent = "Username saved!";
});
byId("clearSaved").addEventListener("click", () => {
    savedHandles.length = 0;
    renderSavedHandles();
});
byId("cleanText").addEventListener("click", cleanText);

//===================================================
// Step 9 - Initialize App
//===================================================

byId("bioCount").textContent = byId("bio").value.length + " / 100";
updateProfile();
cleanText();
renderSavedHandles();