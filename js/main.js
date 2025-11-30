const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const target = parseFloat(counter.dataset.target) || 0;
  const unitHtml = counter.dataset.unit || "";
  const start = parseFloat(counter.dataset.start) || 0;
  const duration = parseInt(counter.dataset.duration) || 15000; // ms

  let current = start;
  counter.innerHTML = Number(start).toLocaleString() + unitHtml;

  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic for nicer feel:
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = start + (target - start) * eased;

    // if target is integer-like, show integers, else show one decimal
    const isInt = Number.isInteger(target) && Number.isInteger(start);
    counter.innerHTML = (isInt ? Math.round(value) : value.toFixed(1)).toLocaleString() + unitHtml;

    if (progress < 1) requestAnimationFrame(step);
    else counter.innerHTML = target.toLocaleString() + unitHtml;
  }

  requestAnimationFrame(step);
});
const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        // remove 'active' class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        
        // add 'active' to the clicked one
        this.classList.add('active');
      });
    });
    const chooseSections = document.querySelectorAll(".choose-sec");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

chooseSections.forEach(sec => observer.observe(sec));

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section-animate");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // كل section مرة واحدة
        }
      });
    },
    { threshold: 0.2 } // يظهر قبل ما يوصل لنص الشاشة
  );

  sections.forEach(section => observer.observe(section));
});

