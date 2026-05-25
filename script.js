document.addEventListener('DOMContentLoaded', () => {
    // 1. Sélection des éléments du DOM
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');

    // 2. Charger les tâches sauvegardées au démarrage
    loadTasks();

    // 3. Écouteurs d'événements pour ajouter une tâche
    addBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // --- Fonctions Principales ---

    function addTask() {
        const taskText = taskInput.value.trim();
        
        // Empêcher l'ajout de tâches vides
        if (taskText === '') {
            return;
        }

        // Créer l'élément dans le DOM
        createTaskElement(taskText);
        
        // Sauvegarder et réinitialiser l'input
        saveTasks();
        taskInput.value = '';
    }

    function createTaskElement(taskText, isCompleted = false) {
        // Créer l'élément <li> (la ligne de la tâche)
        const li = document.createElement('li');
        if (isCompleted) {
            li.classList.add('completed');
        }

        // Créer le texte de la tâche (cliquable pour la marquer comme terminée)
        const span = document.createElement('span');
        span.textContent = taskText;
        span.classList.add('task-text');
        span.addEventListener('click', () => {
            li.classList.toggle('completed');
            saveTasks(); // Sauvegarder le nouvel état
        });

        // Créer le bouton de suppression
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Supprimer';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => {
            li.remove();
            saveTasks(); // Sauvegarder la liste après suppression
        });

        // Assembler les éléments
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }

    // --- Gestion du LocalStorage ---

    function saveTasks() {
        const tasks = [];
        // Parcourir toutes les tâches (<li>) actuelles
        taskList.querySelectorAll('li').forEach(li => {
            tasks.push({
                text: li.querySelector('.task-text').textContent,
                completed: li.classList.contains('completed')
            });
        });
        // Convertir le tableau en chaîne JSON et le sauvegarder
        localStorage.setItem('myTasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        // Récupérer la chaîne JSON et la convertir en tableau (ou tableau vide si null)
        const savedTasks = JSON.parse(localStorage.getItem('myTasks')) || [];
        // Recréer chaque tâche dans le DOM
        savedTasks.forEach(task => createTaskElement(task.text, task.completed));
    }
});