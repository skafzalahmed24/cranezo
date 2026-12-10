// Google Analytics (GA4) for the public website. The admin panel and owner portal are never tracked.
// Set the Measurement ID ("G-XXXXXXXXXX", from analytics.google.com > Admin > Data streams) in frontend/.env:
//   VITE_GA_ID=G-XXXXXXXXXX
// then build again. Without it nothing is loaded.
const GA_ID = import.meta.env.VITE_GA_ID || '';

let started = false;
function start() {
  if (started) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, so this cannot be an arrow function
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // pages change without a reload, so page views are sent by trackPage
  window.gtag('config', GA_ID, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

let last = '';
export function trackPage(path, title) {
  if (!GA_ID || path === last) return;
  last = path;
  start();
  window.gtag('event', 'page_view', { page_path: path, page_title: title, page_location: window.location.href });
}
