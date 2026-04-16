const form = document.getElementById("registrationForm");
const tableBody = document.getElementById("candidateTable");
const messageBox = document.getElementById("formMessage");

let candidates = [];

// Form Submit
form.addEventListener("submit", async (e) => {
   e.preventDefault();

  const name = fullName.value.trim();
  const ageValue = age.value.trim();
  const phoneValue = phone.value.trim();
  const emailValue = email.value.trim();
  const qualificationValue = qualification.value;

  // Fill all Deatails
  if (!name || !ageValue || !phoneValue || !emailValue || !qualificationValue) {
    return showMessage("All fields are required", "red");
  }

  // Phone_Number validation
  if (!/^\d{10}$/.test(phoneValue)) {
    return showMessage("Phone number must be 10 digits", "red");
  }

  // Email validation
  if (!/^\S+@\S+\.\S+$/.test(emailValue)) {
    return showMessage("Enter a valid email address", "red");
  }

  // Unique checking
  const alreadyExists = candidates.some(
    (c) => c.phone === phoneValue || c.email === emailValue
  );

  if (alreadyExists) {
    return showMessage("Phone or Email already exists", "red");
  }

  // Real-world api
  await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      age: ageValue,
      phone: phoneValue,
      email: emailValue,
      qualification: qualificationValue,
    }),
  });

  candidates.push({
    id: Date.now(),
    name,
    age: ageValue,
    phone: phoneValue,
    email: emailValue,
    qualification: qualificationValue,  
  });

  renderTable();
  form.reset();
  showMessage("Registration completed successfully", "green");
});

// Display Data
function renderTable() {
  tableBody.innerHTML = "";

  candidates.forEach((c) => {
    tableBody.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.age}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td>${c.qualification}</td>
        <td>
          <button class="delete-btn" onclick="deleteCandidate(${c.id})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// Delete Record
function deleteCandidate(id) {
  candidates = candidates.filter((c) => c.id !== id);
  renderTable();
}

// Message Handler
function showMessage(text, color) {
  messageBox.textContent = text;
  messageBox.style.color = color;
}
           