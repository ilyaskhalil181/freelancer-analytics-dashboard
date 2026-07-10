document.addEventListener('DOMContentLoaded', () => {
    // DOM Element hooks
    const contractForm = document.getElementById('contract-form');
    const projectTitle = document.getElementById('project-title');
    const projectBudget = document.getElementById('project-budget');
    const projectPlatform = document.getElementById('project-platform');
    const contractList = document.getElementById('contract-list');
    const totalRevenueDisplay = document.getElementById('total-revenue');

    // Data State Array matching recruiter expectations
    let contracts = JSON.parse(localStorage.getItem('quantum_contracts')) || [];

    // Financial pipeline calculation logic
    function updateMetrics() {
        const total = contracts.reduce((sum, item) => sum + parseFloat(item.budget || 0), 0);
        totalRevenueDisplay.textContent = `$${total.toLocaleString()}`;
    }

    // Dynamic rendering framework engine
    function renderDashboard() {
        contractList.innerHTML = '';

        if (contracts.length === 0) {
            contractList.innerHTML = `<li class="empty-state">No contracts active in your pipeline.</li>`;
            updateMetrics();
            return;
        }

        contracts.forEach(contract => {
            const li = document.createElement('li');
            li.className = 'contract-item';
            li.innerHTML = `
                <div class="contract-details">
                    <span class="platform-badge ${contract.platform.toLowerCase()}">${contract.platform}</span>
                    <strong class="project-name">${contract.title}</strong>
                </div>
                <div class="contract-meta">
                    <span class="project-cost">$${parseFloat(contract.budget).toLocaleString()}</span>
                    <button class="btn-delete" data-id="${contract.id}">Remove</button>
                </div>
            `;
            contractList.appendChild(li);
        });

        updateMetrics();
    }

    // Interactivity engine
    contractForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newContract = {
            id: Date.now(),
            title: projectTitle.value.trim(),
            budget: projectBudget.value,
            platform: projectPlatform.value
        };

        contracts.push(newContract);
        localStorage.setItem('quantum_contracts', JSON.stringify(contracts));
        
        // Reset inputs smoothly
        projectTitle.value = '';
        projectBudget.value = '';
        
        renderDashboard();
    });

    // Event delegation handling dynamic card removals
    contractList.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete')) {
            const targetId = parseInt(e.target.getAttribute('data-id'), 10);
            contracts = contracts.filter(c => c.id !== targetId);
            localStorage.setItem('quantum_contracts', JSON.stringify(contracts));
            renderDashboard();
        }
    });

    // Boot up screen rendering initial pass
    renderDashboard();
});