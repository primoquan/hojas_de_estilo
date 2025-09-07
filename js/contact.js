// Contact form validation and handling
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Clear previous error messages
      clearErrors()

      // Validate form
      let isValid = true

      // Validate nombre
      const nombre = document.getElementById("nombre").value.trim()
      if (nombre === "") {
        showError("nombreError", "El nombre es requerido")
        isValid = false
      } else if (nombre.length < 2) {
        showError("nombreError", "El nombre debe tener al menos 2 caracteres")
        isValid = false
      }

      // Validate email
      const email = document.getElementById("email").value.trim()
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (email === "") {
        showError("emailError", "El correo electrónico es requerido")
        isValid = false
      } else if (!emailRegex.test(email)) {
        showError("emailError", "Por favor ingresa un correo electrónico válido")
        isValid = false
      }

      // Validate telefono (optional but if provided, should be valid)
      const telefono = document.getElementById("telefono").value.trim()
      if (telefono !== "") {
        const telefonoRegex = /^[+]?[0-9\s\-$$$$]{10,}$/
        if (!telefonoRegex.test(telefono)) {
          showError("telefonoError", "Por favor ingresa un número de teléfono válido")
          isValid = false
        }
      }

      // Validate tipo de proyecto
      const tipoProyecto = document.getElementById("tipoProyecto").value
      if (tipoProyecto === "") {
        showError("tipoProyectoError", "Por favor selecciona un tipo de proyecto")
        isValid = false
      }

      // Validate mensaje
      const mensaje = document.getElementById("mensaje").value.trim()
      if (mensaje === "") {
        showError("mensajeError", "El mensaje es requerido")
        isValid = false
      } else if (mensaje.length < 10) {
        showError("mensajeError", "El mensaje debe tener al menos 10 caracteres")
        isValid = false
      }

      // If form is valid, simulate form submission
      if (isValid) {
        // Show success message
        alert("¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.")

        // Reset form
        contactForm.reset()

        // In a real application, you would send the data to a server here
        console.log("Form data:", {
          nombre: nombre,
          email: email,
          telefono: telefono,
          tipoProyecto: tipoProyecto,
          mensaje: mensaje,
        })
      }
    })

    // Real-time validation
    const inputs = contactForm.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })

      input.addEventListener("input", function () {
        // Clear error message when user starts typing
        const errorElement = document.getElementById(this.id + "Error")
        if (errorElement) {
          errorElement.textContent = ""
        }
      })
    })
  }

  function validateField(field) {
    const fieldId = field.id
    const value = field.value.trim()

    switch (fieldId) {
      case "nombre":
        if (value === "") {
          showError("nombreError", "El nombre es requerido")
        } else if (value.length < 2) {
          showError("nombreError", "El nombre debe tener al menos 2 caracteres")
        }
        break

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (value === "") {
          showError("emailError", "El correo electrónico es requerido")
        } else if (!emailRegex.test(value)) {
          showError("emailError", "Por favor ingresa un correo electrónico válido")
        }
        break

      case "telefono":
        if (value !== "") {
          const telefonoRegex = /^[+]?[0-9\s\-$$$$]{10,}$/
          if (!telefonoRegex.test(value)) {
            showError("telefonoError", "Por favor ingresa un número de teléfono válido")
          }
        }
        break

      case "tipoProyecto":
        if (value === "") {
          showError("tipoProyectoError", "Por favor selecciona un tipo de proyecto")
        }
        break

      case "mensaje":
        if (value === "") {
          showError("mensajeError", "El mensaje es requerido")
        } else if (value.length < 10) {
          showError("mensajeError", "El mensaje debe tener al menos 10 caracteres")
        }
        break
    }
  }

  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId)
    if (errorElement) {
      errorElement.textContent = message
    }
  }

  function clearErrors() {
    const errorElements = document.querySelectorAll(".error-message")
    errorElements.forEach((element) => {
      element.textContent = ""
    })
  }
})
