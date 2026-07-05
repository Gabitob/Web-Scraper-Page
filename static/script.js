document.getElementById('scraperForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const url = document.getElementById('url').value;
    const opcao = document.querySelector('input[name="opcao"]:checked').value;
    const submitBtn = document.getElementById('submitBtn');
    const resultsDiv = document.getElementById('results');
    const errorDiv = document.getElementById('error');
    
    resultsDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('/scrape', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url, opcao })
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayResults(data);
        } else {
            showError(data.error || 'Erro ao processar a solicitação');
        }
    } catch (error) {
        showError('Erro de conexão com o servidor');
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    const resultsTitle = document.getElementById('resultsTitle');
    const resultsCount = document.getElementById('resultsCount');
    const resultsContent = document.getElementById('resultsContent');
    
    resultsTitle.textContent = data.tipo;
    resultsCount.textContent = `${data.quantidade} encontrado(s)`;
    
    resultsContent.innerHTML = '';
    
    data.resultados.forEach((item, index) => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        
        if (typeof item === 'object' && item.texto && item.link) {
            resultItem.innerHTML = `
                <span class="index">${index + 1}.</span>
                <span>${item.texto}</span>
                <br>
                <a href="${item.link}" target="_blank">${item.link}</a>
            `;
        } else {
            resultItem.innerHTML = `<span class="index">${index + 1}.</span> ${item}`;
        }
        
        resultsContent.appendChild(resultItem);
    });
    
    resultsDiv.classList.remove('hidden');
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}
