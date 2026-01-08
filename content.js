function collectSignals() {
  const hasPassword = !!document.querySelector('input[type="password"]');

  const forms = document.querySelectorAll("form");
  let externalForm = false;

  forms.forEach(form => {
    if (form.action && !form.action.includes(location.hostname)) {
      externalForm = true;
    }
  });

  return {
    title: document.title,
    hasPassword,
    externalForm
  };
}

chrome.runtime.sendMessage({
  type: "SITE_SIGNALS",
  data: collectSignals()
});
