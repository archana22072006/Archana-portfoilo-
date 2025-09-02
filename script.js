// Animate skills when page loads
document.addEventListener("DOMContentLoaded", () => {
  const skills = document.querySelectorAll(".skill");

  skills.forEach((skill, index) => {
    setTimeout(() => {
      skill.style.opacity = "1";
      skill.style.transform = "translateY(0)";
    }, index * 300);
  });
});