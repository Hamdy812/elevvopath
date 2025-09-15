document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('namee').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let valid = true;

    if (name === "" || email === "" || subject === "" || message === "") {
      valid = false;
      return alert('Please fill all fields');
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      valid = false;
      return alert('Please add a valid email');
    }

    if (valid) {
      alert('Form submitted successfully!');
      form.reset();
    }
  });
});
