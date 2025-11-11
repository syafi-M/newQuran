export function lazyload(el, accessor) {
  const callback = accessor();

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        callback(); // Run the action
        observer.unobserve(el); // Only run once
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(el);
}

export const convertToArabicNumber = (num) => {
  return num.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
};
