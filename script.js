document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-open-project]").forEach((button) => {
    const dialog = document.getElementById(button.dataset.openProject);
    if (!dialog) return;

    button.addEventListener("click", () => dialog.showModal());
    dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  const form = document.querySelector("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);

    // Change this to the email address where you want to receive messages.
    const recipient = "danazhuravlova14@gmail.com";
    const subject = encodeURIComponent("Coffee coaching enquiry");
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );

    const note = document.querySelector("#form-note");
    note.textContent = "Opening your email app. If nothing opens, check that a default email app is set up.";
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
});
