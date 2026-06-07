function showResume() {
    alert("📄 Krishna Koushik Siripurapu - Java Full Stack Developer\n\nEducation: BTech CSE 2025, CGPA 6.7\nSkills: Java, Spring Boot, React.js, Hibernate, MySQL, REST APIs, JWT\nProjects: Online Stock Trading System, Recruitment Fraud Detection (DL)\nInternship: Bharat Intern (Web Development)\nContact: krishnakoushik4473@gmail.com | 6302884816");
  }
  
  document.getElementById('resumeBtn').addEventListener('click', showResume);
  document.getElementById('heroResumeBtn').addEventListener('click', showResume);
  
  document.getElementById('viewProjectsBtn').addEventListener('click', () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });
  
  const form = document.getElementById('messageForm');
  const feedbackDiv = document.getElementById('formFeedback');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('msgInput').value.trim();
    if (!name || !email || !message) {
      feedbackDiv.style.color = "#b91c1c";
      feedbackDiv.innerText = "❌ Please fill all fields before sending.";
      setTimeout(() => { feedbackDiv.innerText = ""; }, 2500);
      return;
    }
    if (!email.includes('@')) {
      feedbackDiv.style.color = "#b91c1c";
      feedbackDiv.innerText = "❌ Please enter a valid email address.";
      setTimeout(() => { feedbackDiv.innerText = ""; }, 2500);
      return;
    }
    feedbackDiv.style.color = "#166534";
    feedbackDiv.innerHTML = `✅ Thanks ${name}! Your message has been sent. I'll get back to you soon.`;
    form.reset();
    setTimeout(() => { feedbackDiv.innerText = ""; }, 3000);
  });