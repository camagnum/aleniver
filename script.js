const eventos = {
  "Bossa e Boteco - Quinta 08/01": ["Almoço de chegada", "Tarde de praia de quinta", "Noite de boteco"],
  "Brazil Core - Sexta 09/01": ["Aula de Yoga com vista", "Almoço brasileiro", "Tarde de praia de sexta", "Balada épica"],
  "Party&Vibes - Sábado 10/01": ["Brunch cura ressaca", "Tarde Al Mare"],
  "Caô de Domingo - 11/01": ["Almoço do adeus"]
}

// Bossa e Boteco - Quinta 8/1

// Brazil Core - Sexta 9/1

// - Manhã: Aula de Yoga com vista
// - Almoço brasileiro
// - Tarde praia de sexta
// - Balada épica

// Party&Vibes - Sábado 10/1
// - Brunch cura ressaca
// - Tarde Al Mare

// Caô de Domingo - 11/1
// - Almoço do adeus

// Renderizar programação
const eventosDiv = document.getElementById("eventos")
for (let dia in eventos) {
  const diaEl = document.createElement("div")
  diaEl.innerHTML = `<span><strong>${dia}</strong></span>: ${eventos[dia].join(", ")}`
  eventosDiv.appendChild(diaEl)
}

// Renderizar checkboxes
const checkboxesDiv = document.getElementById("eventCheckboxes")
for (let dia in eventos) {
  eventos[dia].forEach(ev => {
    const label = document.createElement("label")
    label.innerHTML = `<input type="checkbox" value="${ev}"> ${ev}`
    checkboxesDiv.appendChild(label)
  })
}

// Submissão
const form = document.getElementById("rsvpForm")
form.addEventListener("submit", async e => {
  e.preventDefault()
  const formData = new FormData(form)
  const selectedEvents = Array.from(checkboxesDiv.querySelectorAll("input:checked")).map(i => i.value)

  const rsvp = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    selectedEvents
  }

  try {
    const res = await fetch("/.netlify/functions/rsvp", {
      method: "POST",
      body: JSON.stringify(rsvp)
    })
    const result = await res.json()

    if(result.success) {
      const conviteDiv = document.getElementById("convite")
      conviteDiv.classList.remove("hidden")
      conviteDiv.innerHTML = `<h3>Convite personalizado para ${rsvp.name}</h3>
        <p>Você confirmou presença nos seguintes eventos:</p>
        <ul>${selectedEvents.map(ev => `<li>${ev}</li>`).join("")}</ul>
        <p>Estamos ansiosos para te ver!</p>`
    } else {
      alert("Erro ao enviar RSVP: " + result.error)
    }

  } catch(err) {
    alert("Erro na requisição: " + err.message)
  }
})