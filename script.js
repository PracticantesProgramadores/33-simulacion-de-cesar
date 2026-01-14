const levels = [
    {
        id: 1,
        title: "Sócrates y el origen del conocimiento",
        context: "Sócrates pensaba que las personas no nacen sabiendo, sino que aprenden al reconocer que no lo saben todo. Para él, el conocimiento se logra haciendo preguntas, dialogando con otros y reflexionando sobre las respuestas. Su método buscaba que el estudiante pensara por sí mismo.",
        task: "Ordena el proceso mediante el cual una persona llega al conocimiento según Sócrates.",
        sequence: ["Reconocer la ignorancia", "Hacer preguntas", "Dialogar", "Reflexionar", "Alcanzar conocimiento"]
    },
    {
        id: 2,
        title: "Platón y el mito de la caverna",
        context: "Platón explicaba que muchas personas viven engañadas por lo que ven, creyendo que eso es la realidad. A través del mito de la caverna, mostró que el conocimiento verdadero se alcanza cuando la persona se libera de la ignorancia y conoce la verdad por sí misma.",
        task: "Ordena las etapas del paso de la ignorancia al conocimiento verdadero.",
        sequence: ["Prisioneros encadenados", "Sombras en la pared", "Liberación de un prisionero", "Salida al mundo real", "Conocimiento de la verdad"]
    },
    {
        id: 3,
        title: "Aristóteles y cómo conocemos",
        context: "Aristóteles creía que el conocimiento comienza con los sentidos. Primero percibimos el mundo, luego recordamos lo que hemos vivido y, con el tiempo, formamos conocimientos más complejos a partir de la experiencia repetida.",
        task: "Ordena el proceso del conocimiento humano.",
        sequence: ["Experiencia", "Percepción", "Memoria", "Experiencia repetida", "Conocimiento"]
    },
    {
        id: 4,
        title: "Descartes y la duda metódica",
        context: "René Descartes propuso dudar de todo para encontrar una verdad segura. Dudó de los sentidos, del conocimiento y de la realidad, hasta llegar a una idea que no podía negar: si piensa, existe.",
        task: "Ordena el camino de la duda hacia una verdad segura.",
        sequence: ["Dudar de todo", "Dudar de los sentidos", "Dudar del conocimiento", "Pensar", "Existir"]
    },
    {
        id: 5,
        title: "John Locke y el empirismo",
        context: "John Locke afirmaba que la mente humana nace como una tabla en blanco. Todo lo que sabemos lo aprendemos a través de la experiencia y los sentidos. No nacemos con ideas, las adquirimos con el tiempo.",
        task: "Ordena cómo se forma el conocimiento según la experiencia.",
        sequence: ["Nacimiento", "Mente en blanco", "Experiencias", "Ideas", "Conocimiento"]
    },
    {
        id: 6,
        title: "Immanuel Kant y el conocimiento humano",
        context: "Kant explicó que el conocimiento no depende solo de la experiencia ni solo de la razón, sino de la unión de ambas. La experiencia nos da información y la mente la organiza para comprender el mundo.",
        task: "Ordena cómo se construye el conocimiento.",
        sequence: ["Experiencia", "Sensibilidad", "Entendimiento", "Razón", "Conocimiento"]
    },
    {
        id: 7,
        title: "Nietzsche y la transformación del ser humano",
        context: "Nietzsche explicó que el ser humano pasa por diferentes etapas de crecimiento personal. Usó símbolos para mostrar cómo una persona pasa de obedecer reglas a crear su propio camino.",
        task: "Ordena las etapas del desarrollo del espíritu humano.",
        sequence: ["Camello (obediencia)", "León (rebeldía)", "Niño (creación)"]
    },
    {
        id: 8,
        title: "Karl Marx y la sociedad",
        context: "Karl Marx analizó cómo se organiza la sociedad y cómo el trabajo y la economía influyen en la vida de las personas. Para él, los conflictos sociales surgen por las diferencias entre clases sociales.",
        task: "Ordena el proceso del conflicto social.",
        sequence: ["Producción", "Trabajo", "Clases sociales", "Conflicto", "Cambio social"]
    },
    {
        id: 9,
        title: "Sartre y el existencialismo",
        context: "Jean-Paul Sartre afirmaba que las personas no nacen con un destino definido. Primero existen, luego eligen sus acciones y, con ellas, construyen quiénes son. Cada decisión tiene consecuencias.",
        task: "Ordena el proceso de construcción de la identidad.",
        sequence: ["Existencia", "Elección", "Acción", "Responsabilidad", "Identidad"]
    },
    {
        id: 10,
        title: "Evolución de la filosofía",
        context: "A lo largo de la historia, la filosofía ha cambiado según las preguntas que se hacía el ser humano en cada época. Cada periodo buscó explicar la realidad desde diferentes puntos de vista.",
        task: "Ordena las etapas históricas de la filosofía.",
        sequence: ["Filosofía antigua", "Filosofía medieval", "Filosofía moderna", "Filosofía contemporánea"]
    }
];

let currentLevelIndex = 0;
let currentLevelData = null;
let timerInterval;
let startTime;
let totalPausedTime = 0;
let lastPauseTime = 0;
let isGameRunning = false;

// DOM Elements
const levelTitleEl = document.getElementById('level-title');
const levelContextEl = document.getElementById('level-context');
const levelTaskEl = document.getElementById('level-task');
const cardsContainer = document.getElementById('cards-container');
const feedbackArea = document.getElementById('feedback-area');
const progressBar = document.getElementById('progress');
const checkBtn = document.getElementById('check-btn');
const nextBtn = document.getElementById('next-btn');
const retryBtn = document.getElementById('retry-btn');
const timerEl = document.getElementById('timer');

// Initialization
function initGame() {
    startTimer();
    loadLevel(currentLevelIndex);
    
    checkBtn.addEventListener('click', checkOrder);
    nextBtn.addEventListener('click', nextLevel);
    retryBtn.addEventListener('click', resetCurrentLevel);
}

// Timer Functions
function startTimer() {
    if (isGameRunning) return;
    
    startTime = Date.now();
    isGameRunning = true;
    
    timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const currentTime = Date.now();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    
    const minutes = Math.floor(elapsedTime / 60);
    const seconds = elapsedTime % 60;
    
    const formattedTime = `⏱️ ${padZero(minutes)}:${padZero(seconds)}`;
    timerEl.textContent = formattedTime;
}

function padZero(num) {
    return num.toString().padStart(2, '0');
}

function stopTimer() {
    clearInterval(timerInterval);
    isGameRunning = false;
    return Math.floor((Date.now() - startTime) / 1000);
}

function getQualification(totalSeconds) {
    // 10 levels. 
    // Super fast: < 3 mins (180s)
    // Fast: < 5 mins (300s)
    // Normal: < 8 mins (480s)
    
    if (totalSeconds < 180) {
        return {
            title: "Filósofo Maestro 🏆",
            message: "¡Impresionante! Tienes una mente ágil y profunda.",
            score: "100/100"
        };
    } else if (totalSeconds < 300) {
        return {
            title: "Pensador Ágil 🧠",
            message: "¡Excelente trabajo! Has demostrado gran comprensión.",
            score: "90/100"
        };
    } else if (totalSeconds < 480) {
        return {
            title: "Aprendiz Reflexivo 📚",
            message: "Muy bien. Te tomaste tu tiempo para reflexionar.",
            score: "80/100"
        };
    } else {
        return {
            title: "Explorador del Saber 🕯️",
            message: "Completaste el reto con perseverancia. ¡Sigue así!",
            score: "70/100"
        };
    }
}

function loadLevel(index) {
    if (index >= levels.length) {
        showGameComplete();
        return;
    }

    currentLevelData = levels[index];
    
    // Update UI text
    levelTitleEl.textContent = `Nivel ${currentLevelData.id} – ${currentLevelData.title}`;
    levelContextEl.textContent = currentLevelData.context;
    levelTaskEl.textContent = currentLevelData.task;
    
    // Update progress
    const progressPercentage = ((index) / levels.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    // Reset feedback and buttons
    feedbackArea.textContent = '';
    feedbackArea.className = 'feedback-area';
    checkBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    retryBtn.classList.add('hidden');
    cardsContainer.classList.remove('locked');

    // Create shuffled cards
    createCards(currentLevelData.sequence);
}

function createCards(sequence) {
    cardsContainer.innerHTML = '';
    
    // Create a copy and shuffle
    let shuffled = [...sequence];
    // Simple shuffle ensuring it's not the same as original (if possible and array length > 1)
    if (shuffled.length > 1) {
        let attempts = 0;
        do {
            shuffled.sort(() => Math.random() - 0.5);
            attempts++;
        } while (JSON.stringify(shuffled) === JSON.stringify(sequence) && attempts < 10);
    }

    shuffled.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.draggable = true;
        card.textContent = item;
        card.dataset.value = item;
        
        // Drag events
        card.addEventListener('dragstart', handleDragStart);
        card.addEventListener('dragend', handleDragEnd);
        
        // Touch events for mobile
        card.addEventListener('touchstart', handleTouchStart, {passive: false});
        card.addEventListener('touchmove', handleTouchMove, {passive: false});
        card.addEventListener('touchend', handleTouchEnd);
        
        cardsContainer.appendChild(card);
    });

    // Container events for drop
    cardsContainer.addEventListener('dragover', handleDragOver);
}

// Drag and Drop Logic
let draggedItem = null;

function handleDragStart(e) {
    draggedItem = this;
    setTimeout(() => this.classList.add('dragging'), 0);
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    draggedItem = null;
    
    // Reset styles for all cards
    const cards = cardsContainer.querySelectorAll('.card');
    cards.forEach(card => card.style.transform = '');
}

function handleDragOver(e) {
    e.preventDefault();
    const afterElement = getDragAfterElement(cardsContainer, e.clientY);
    const draggable = document.querySelector('.dragging');
    
    if (afterElement == null) {
        cardsContainer.appendChild(draggable);
    } else {
        cardsContainer.insertBefore(draggable, afterElement);
    }
}

// Touch support
let touchDragItem = null;
let touchStartY = 0;

function handleTouchStart(e) {
    touchDragItem = this;
    touchStartY = e.touches[0].clientY;
    setTimeout(() => this.classList.add('dragging'), 0);
}

function handleTouchMove(e) {
    e.preventDefault();
    const touchY = e.touches[0].clientY;
    
    const afterElement = getDragAfterElement(cardsContainer, touchY);
    const draggable = touchDragItem;
    
    if (afterElement == null) {
        cardsContainer.appendChild(draggable);
    } else {
        cardsContainer.insertBefore(draggable, afterElement);
    }
}

function handleTouchEnd(e) {
    if (touchDragItem) {
        touchDragItem.classList.remove('dragging');
        touchDragItem = null;
    }
    cardsContainer.classList.remove('drag-over');
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Validation Logic
function checkOrder() {
    const currentCards = [...cardsContainer.querySelectorAll('.card')];
    const currentSequence = currentCards.map(card => card.dataset.value);
    const correctSequence = currentLevelData.sequence;

    let isCorrect = true;

    // Check individual cards
    currentCards.forEach((card, index) => {
        if (card.dataset.value === correctSequence[index]) {
            card.classList.add('correct');
            card.classList.remove('incorrect');
        } else {
            card.classList.add('incorrect');
            card.classList.remove('correct');
            isCorrect = false;
        }
    });

    if (isCorrect) {
        feedbackArea.textContent = '¡Correcto! ❇️ Has ordenado el pensamiento correctamente.';
        feedbackArea.className = 'feedback-area feedback-success';
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        
        // Disable dragging
        currentCards.forEach(card => {
            card.draggable = false;
            // Remove touch listeners? Or just ignore in logic
        });
        
        // Update progress to next step visual
        const progressPercentage = ((currentLevelIndex + 1) / levels.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
        
    } else {
        feedbackArea.textContent = 'Incorrecto ❌. Revisa el orden e inténtalo de nuevo.';
        feedbackArea.className = 'feedback-area feedback-error';
        checkBtn.classList.add('hidden');
        retryBtn.classList.remove('hidden');
    }
}

function nextLevel() {
    currentLevelIndex++;
    loadLevel(currentLevelIndex);
}

function resetCurrentLevel() {
    loadLevel(currentLevelIndex);
}

function showGameComplete() {
    const totalSeconds = stopTimer();
    const qualification = getQualification(totalSeconds);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    cardsContainer.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div style="font-size: 3rem; margin-bottom: 20px;">🎉</div>
            <h2 style="color: var(--primary-color); font-size: 2rem;">¡Felicidades!</h2>
            <p style="font-size: 1.2rem;">Has completado todos los niveles.</p>
            
            <div style="background: #f8f9fa; border-radius: 10px; padding: 20px; margin: 30px 0; border: 2px solid var(--accent-color);">
                <h3 style="margin: 0 0 10px; color: var(--accent-color);">${qualification.title}</h3>
                <p style="font-size: 2rem; font-weight: bold; margin: 10px 0; color: var(--primary-color);">${qualification.score}</p>
                <p style="margin: 0;">Tiempo Total: <strong>${padZero(minutes)}:${padZero(seconds)}</strong></p>
                <p style="margin-top: 15px; font-style: italic; color: #555;">"${qualification.message}"</p>
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: center;">
                <button onclick="location.reload()" class="btn primary-btn">Jugar de nuevo</button>
                <a href="index.html" class="btn secondary-btn" style="text-decoration: none; display: inline-block;">Volver al Inicio</a>
            </div>
        </div>
    `;
    levelTitleEl.textContent = "Resultados Finales";
    levelContextEl.textContent = "";
    levelTaskEl.textContent = "";
    levelContextEl.style.display = 'none';
    levelTaskEl.style.display = 'none';
    
    checkBtn.classList.add('hidden');
    nextBtn.classList.add('hidden');
    retryBtn.classList.add('hidden');
    timerEl.classList.add('hidden');
    progressBar.style.width = '100%';
}

// Start the game
initGame();
