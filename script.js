const form = document.getElementById("membership-form");
const messageEl = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const firstName = document.getElementById("first-name").value.trim();
  const lastName = document.getElementById("last-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const membership = document.querySelector('input[name="membership-type"]:checked');
  const notes = document.getElementById("notes").value.trim();

  const features = Array.from(
    document.querySelectorAll('input[name="features"]:checked')
  ).map((cb) => cb.value);

  if (!firstName || !lastName || !email || !password || !membership) {
    messageEl.style.color = "#c62828";
    messageEl.textContent = "Please complete all required fields.";
    return;
  }

  if (password.length < 6) {
    messageEl.style.color = "#c62828";
    messageEl.textContent = "Password must be at least 6 characters.";
    return;
  }

  messageEl.style.color = "#2e7d32";
  messageEl.textContent = `Registered ${firstName} ${lastName} (${membership.value})${features.length ? " with " + features.join(", ") : ""
    }${notes ? " — Notes: " + notes : ""}.`;

  form.reset();
});