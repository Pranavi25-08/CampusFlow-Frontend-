function login() {
  let regNo = document.getElementById("regNumber").value;
  let password = document.getElementById("password").value;
  let dept = document.getElementById("department").value;

  if (regNo && password) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("profileReg").innerText = regNo;
    document.getElementById("profileDept").innerText = dept;
  } else {
    alert("Enter Register Number and Password");
  }
}

function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginPage").style.display = "block";
}

function showSection(section) {
  let sections = ["profile", "courses", "projects", "discussion", "notifications", "leaderboard"];
  sections.forEach((s) => document.getElementById(s).classList.add("hidden"));
  document.getElementById(section).classList.remove("hidden");
}
