// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// AJAX Form Submission (Prevents page redirect & sends directly to Gmail)
const enquiryForm = document.getElementById('enquiryForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

enquiryForm.addEventListener('submit', function(e) {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending Enquiry... <i class="fas fa-spinner fa-spin"></i>';
    formStatus.textContent = '';

    const formData = new FormData(enquiryForm);

    fetch("https://formsubmit.co/ajax/kranthikumar.vemula799@gmail.com", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        formStatus.style.color = "#16a34a";
        formStatus.textContent = "Thank you! Your enquiry has been sent to BOQ Projects. We will contact you shortly.";
        enquiryForm.reset();
    })
    .catch(error => {
        formStatus.style.color = "#dc2626";
        formStatus.textContent = "Something went wrong. Please call us directly at +91 79937 45484.";
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Enquiry <i class="fas fa-paper-plane"></i>';
    });
});
