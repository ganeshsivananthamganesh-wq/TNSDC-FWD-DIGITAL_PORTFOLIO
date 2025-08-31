// Add new project dynamically
document.getElementById("addProjectBtn").addEventListener("click", function () {
  const projectGrid = document.querySelector(".projects-grid");

  const newProject = document.createElement("div");
  newProject.classList.add("project-card");
  newProject.innerHTML = `
    <h3>New Project</h3>
    <p>This is a newly added project. Update its content in script.js.</p>
  `;

  projectGrid.appendChild(newProject);

  // Scroll smoothly to new project
  newProject.scrollIntoView({ behavior: "smooth", block: "center" });
});