const stats = document.querySelectorAll("[data-count]");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      let start = 0;
      const end = +el.dataset.count;
      const interval = setInterval(() => {
        start++;
        el.textContent = start;
        if (start === end) clearInterval(interval);
      }, 20);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.5 });

stats.forEach(s => observer.observe(s));
