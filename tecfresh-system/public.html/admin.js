function save() {
  const data = {
    brand: document.getElementById("brand").value,
    description: document.getElementById("desc").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value
  };

  fetch('/api/footer', {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  })
  .then(() => alert("Guardado ✅"));
}