const loader = document.getElementById("loader");
const progress = document.getElementById("progress");
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const counters = document.querySelectorAll(".stat-num");
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("load", () => {
  loader.style.opacity = "0";
  setTimeout(() => loader.style.display = "none", 350);
});

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(scrollTop / height) * 100}%`;

  let current = "home";
  document.querySelectorAll("section[id]").forEach(section => {
    if (window.scrollY >= section.offsetTop - 220) current = section.id;
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
  });
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

navItems.forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

let countersStarted = false;
function startCounters(){
  if(countersStarted) return;
  countersStarted = true;
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let value = 0;
    const increment = Math.ceil(target / 70);
    const timer = setInterval(() => {
      value += increment;
      if(value >= target){
        counter.textContent = target >= 100 ? `${target}+` : target;
        clearInterval(timer);
      }else{
        counter.textContent = value;
      }
    }, 25);
  });
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) startCounters();
  });
});

const stats = document.querySelector(".hero-stats");
if(stats) statsObserver.observe(stats);
