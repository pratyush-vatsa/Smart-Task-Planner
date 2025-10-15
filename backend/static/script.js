document.getElementById('generate-plan-btn').addEventListener('click', async () => {
    const goalInput = document.getElementById('goal-input');
    const planOutput = document.getElementById('plan-output');
    const loader = document.getElementById('loader');
    const errorMessage = document.getElementById('error-message');
    const userGoal = goalInput.value.trim();

    // Reset UI
    errorMessage.classList.remove('active');
    errorMessage.style.display = 'none';
    planOutput.innerHTML = '';
    planOutput.classList.remove('visible');

    if (!userGoal) {
        showError("Please enter a goal to get started");
        return;
    }

    // Show loader and disable button
    loader.classList.add('active');
    document.getElementById('generate-plan-btn').disabled = true;

    try {
        const response = await fetch('/generate-plan', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ goal: userGoal }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || `Server error: ${response.status}`);
        }

        displayPlan(data);

    } catch (error) {
        console.error("Error:", error);
        showError(error.message || "Failed to generate plan. Please try again.");
    } finally {
        // Hide loader and enable button
        loader.classList.remove('active');
        document.getElementById('generate-plan-btn').disabled = false;
    }
});

// Allow Enter key to trigger generation
document.getElementById('goal-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('generate-plan-btn').click();
    }
});

function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.classList.add('active');
    errorDiv.style.display = 'block';
    
    setTimeout(() => {
        errorDiv.classList.remove('active');
    }, 5000);
}

function displayPlan(plan) {
    const planOutput = document.getElementById('plan-output');

    if (!plan || !plan.tasks || !Array.isArray(plan.tasks)) {
        showError("Received invalid plan data from server.");
        return;
    }

    // Create plan header
    const header = document.createElement('div');
    header.className = 'plan-header';
    header.innerHTML = `
        <div class="plan-title">Your Action Plan</div>
        <div class="plan-subtitle">${plan.goal}</div>
    `;
    planOutput.appendChild(header);

    if (plan.tasks.length === 0) {
        planOutput.innerHTML += `<p style="text-align: center; color: var(--text-dim);">No tasks were generated for this goal.</p>`;
        planOutput.classList.add('visible');
        return;
    }

    // Create task grid
    const taskGrid = document.createElement('div');
    taskGrid.className = 'task-grid';

    plan.tasks.forEach((task, index) => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.style.transitionDelay = `${index * 0.1}s`;

        // Format dependencies
        let depsHTML = '<span style="opacity: 0.5;">None</span>';
        if (task.dependencies && task.dependencies.length > 0) {
            depsHTML = task.dependencies
                .map(d => `<span class="dependency-badge">#${d}</span>`)
                .join('');
        }

        card.innerHTML = `
            <div class="task-header">
                <div class="task-number">${task.task_id}</div>
                <div class="task-title">${task.title}</div>
            </div>
            <div class="task-description">${task.description}</div>
            <div class="task-meta">
                <div class="meta-item">
                    <svg class="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    ${task.estimated_duration}
                </div>
                <div class="meta-item">
                    <svg class="meta-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    ${depsHTML}
                </div>
            </div>
        `;

        taskGrid.appendChild(card);
    });

    planOutput.appendChild(taskGrid);

    // Trigger animations
    setTimeout(() => {
        planOutput.classList.add('visible');
        document.querySelectorAll('.task-card').forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}