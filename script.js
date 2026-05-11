const form = document.getElementById("feedbackForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("userEmail").value;

    const messageBox = document.getElementById("formMessage");

    messageBox.innerText = `Спасибо! Рассылка будет приходить на ${email}`;

    form.reset();
  });
}
