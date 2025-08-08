document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            window.appData = data;
            renderQuestions(data.questions);
        });
});

function renderQuestions(questions) {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    questions.forEach((q, index) => {
        const questionBox = document.createElement('div');
        questionBox.className = 'question-box';
        questionBox.innerHTML = `
            <h3>${q.text}</h3>
            <label><input type="radio" name="q${index}" value="si"> Sí</label>
            <label><input type="radio" name="q${index}" value="no"> No</label>
        `;
        container.appendChild(questionBox);
    });
    
    const button = document.createElement('button');
    button.textContent = 'Calcular';
    button.onclick = checkObligation;
    container.appendChild(button);
}

function checkObligation() {
    const questions = window.appData.questions;
    let isObligado = false;
    
    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === 'si') {
            isObligado = true;
        }
    });

    const resultContainer = document.getElementById('result-container');
    const questionsContainer = document.getElementById('questions-container');
    const resultText = document.getElementById('result-text');
    const cedulaInputContainer = document.getElementById('cedula-input-container');
    const description = document.getElementById('description');
    
    questionsContainer.style.display = 'none';
    resultContainer.style.display = 'block';

    if (isObligado) {
        description.style.display = 'none';
        resultText.textContent = '¡Basado en sus respuestas, es probable que esté obligado a declarar renta!';
        cedulaInputContainer.style.display = 'block';
    } else {
        description.style.display = 'none';
        resultText.textContent = '¡Basado en sus respuestas, es probable que no esté obligado a declarar renta!';
        cedulaInputContainer.style.display = 'none';
        document.getElementById('contact-container').style.display = 'none';
    }
}

function getDeadline() {
    const cedulaInput = document.getElementById('cedula');
    const lastTwoDigits = cedulaInput.value;
    const deadlineText = document.getElementById('deadline-text');
    const deadlines = window.appData.deadlines;
    
    if (lastTwoDigits.length > 0) {
        // Encontrar el plazo correspondiente en el array de deadlines
        const deadlineInfo = deadlines.find(d => d.ultimos_digitos.includes(lastTwoDigits));
        
        if (deadlineInfo) {
            deadlineText.textContent = `Su plazo máximo para declarar es: ${deadlineInfo.fecha}.`;
            updateWhatsappLink();
        } else {
            deadlineText.textContent = 'Por favor, ingrese un número de dos dígitos válido.';
        }
    } else {
        deadlineText.textContent = 'Por favor, ingrese los dos últimos dígitos de su cédula.';
    }
}

function updateWhatsappLink() {
    const contador = window.appData.contador;
    const whatsappLink = document.getElementById('whatsapp-link');
    const message = encodeURIComponent(`Hola, quisiera más información sobre la declaración de renta.`);
    const url = `https://api.whatsapp.com/send?phone=${contador.phone}&text=${message}`;
    whatsappLink.href = url;
}