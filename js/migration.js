const referrer = document.referrer;

if (referrer) {
  const referrerHost = new URL(referrer).hostname.toLowerCase();

  if (/(^|\.)google\.[a-z]{2,}(?:\.[a-z]{2,})?$/.test(referrerHost)) {
    window.location.replace("index.html");
  }
}
