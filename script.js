// Smooth scrolling function
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Form validation and submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm")
  const nameInput = document.getElementById("name")
  const emailInput = document.getElementById("email")
  const messageInput = document.getElementById("message")

  const nameError = document.getElementById("nameError")
  const emailError = document.getElementById("emailError")
  const messageError = document.getElementById("messageError")

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  // Clear error when user starts typing
  function clearError(input, errorElement) {
    input.addEventListener("input", () => {
      if (errorElement.classList.contains("show")) {
        errorElement.classList.remove("show")
        input.classList.remove("error")
      }
    })
  }

  clearError(nameInput, nameError)
  clearError(emailInput, emailError)
  clearError(messageInput, messageError)

  // Form validation
  function validateForm() {
    let isValid = true

    // Reset errors
    nameError.classList.remove("show")
    emailError.classList.remove("show")
    messageError.classList.remove("show")
    nameInput.classList.remove("error")
    emailInput.classList.remove("error")
    messageInput.classList.remove("error")

    // Validate name
    if (!nameInput.value.trim()) {
      nameError.textContent = "Name is required"
      nameError.classList.add("show")
      nameInput.classList.add("error")
      isValid = false
    }

    // Validate email
    if (!emailInput.value.trim()) {
      emailError.textContent = "Email is required"
      emailError.classList.add("show")
      emailInput.classList.add("error")
      isValid = false
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = "Please enter a valid email address"
      emailError.classList.add("show")
      emailInput.classList.add("error")
      isValid = false
    }

    // Validate message
    if (!messageInput.value.trim()) {
      messageError.textContent = "Message is required"
      messageError.classList.add("show")
      messageInput.classList.add("error")
      isValid = false
    }

    return isValid
  }

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault()

    if (validateForm()) {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Portfolio Contact from ${nameInput.value}`)
      const body = encodeURIComponent(
        `Name: ${nameInput.value}\nEmail: ${emailInput.value}\n\nMessage:\n${messageInput.value}`,
      )
      const mailtoLink = `mailto:ogollaabraham18@gmail.com?subject=${subject}&body=${body}`

      // Open email client
      window.location.href = mailtoLink

      // Show success message
      alert("Email client opened! Please send the message from your email app.")

      // Reset form
      form.reset()
    }
  })

  // Add scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-up")
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll(".service-card, .education-card, .project-card, .contact-card")
  animateElements.forEach((el) => observer.observe(el))

  // Navbar background on scroll
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(15, 23, 42, 0.95)"
    } else {
      navbar.style.background = "rgba(15, 23, 42, 0.8)"
    }
  })
})

// Add click handlers for project demo buttons
document.addEventListener("DOMContentLoaded", () => {
  const demoButtons = document.querySelectorAll(".project-card .btn-primary")
  demoButtons.forEach((button) => {
    button.addEventListener("click", () => {
    })
  })
})
