let listaComodos = [];

// Carrega o histórico de casas assim que abre o app
window.onload = function() {
    atualizarDropdownHistorico();
};

function adicionarComodo() {
    const inputNome = document.getElementById('nome-comodo');
    const comprimento = Number(document.getElementById('comp-comodo').value);
    const largura = Number(document.getElementById('larg-comodo').value);
    const nome = inputNome.value.trim();

    if (!nome || comprimento <= 0 || largura <= 0) {
        alert("Por favor, preencha todos os campos do cômodo com valores válidos.");
        return;
    }

    listaComodos.push({ nome, comprimento, largura });

    // Limpa os campos
    inputNome.value = '';
    document.getElementById('comp-comodo').value = '';
    document.getElementById('larg-comodo').value = '';

    atualizarTabela();

    // AJUSTE SOLICITADO: Voltar o cursor para o nome do cômodo
    inputNome.focus();
}

function removerComodo(index) {
    listaComodos.splice(index, 1);
    atualizarTabela();
}

/*function atualizarTabela() {
    const tbody = document.querySelector('#tabela-comodos tbody');
    tbody.innerHTML = '';

    listaComodos.forEach((comodo, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${comodo.nome}</td>
            <td>${comodo.largura} cm</td>
            <td>${comodo.comprimento} cm</td>
            <td><button onclick="removerComodo(${index})" class="btn-delete" style="padding: 4px 8px;">Remover</button></td>
        `;
        tbody.appendChild(tr);
    });
}*/

    function atualizarTabela() {
    const tbody = document.querySelector('#tabela-comodos tbody');
        const tfoot = document.querySelector('#tabela-comodos tfoot');
        
        // Limpa a tabela e o rodapé antes de reconstruir
        tbody.innerHTML = '';
        tfoot.innerHTML = '';

        let m2TotalCasa = 0; // Variável para acumular o total da casa

        listaComodos.forEach((comodo, index) => {
        // Como o app está trabalhando em metros, a multiplicação é direta
        const m2Comodo = comodo.largura * comodo.comprimento;
        
        // Soma ao total acumulado da casa
        m2TotalCasa += m2Comodo;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${comodo.nome}</td>
            <td>${comodo.largura.toFixed(2)} m</td>
            <td>${comodo.comprimento.toFixed(2)} m</td>
            <td><strong>${m2Comodo.toFixed(2)} m²</strong></td>
            <td><button onclick="removerComodo(${index})" class="btn-delete" style="padding: 4px 8px;">Remover</button></td>
        `;
        tbody.appendChild(tr);
    });

    // Se houver cômodos na lista, adiciona a linha de total no rodapé
    if (listaComodos.length > 0) {
        const trTotal = document.createElement('tr');
        trTotal.className = "linha-total-tabela";
        trTotal.innerHTML = `
            <td><strong>TOTAL DA CASA</strong></td>
            <td>-</td>
            <td>-</td>
            <td><strong style="color: #27ae60; font-size: 16px;">${m2TotalCasa.toFixed(2)} m²</strong></td>
            <td>-</td>
        `;
        tfoot.appendChild(trTotal);
    }
}

/*function gerarRelatorio() {
    if (listaComodos.length === 0) {
        alert("Adicione pelo menos um cômodo para gerar o relatório.");
        return;
    }

    const nomeCasa = document.getElementById('nome-casa').value || "Obra Sem Nome";
    document.getElementById('titulo-relatorio').innerText = `Relatório de Materiais: ${nomeCasa}`;

    const containerDetalhes = document.getElementById('detalhes-comodos');
    containerDetalhes.innerHTML = '';

    let totalCapasCasa = 0;
    let agrupamentoTrilhos = {}; 

listaComodos.forEach(comodo => {
    const tamTrilhoCentimetros = (comodo.largura) + 0.15; 
    const tamTrilhoMetros = (tamTrilhoCentimetros / 1).toFixed(2); 

    const qtdTrilhos = Math.round(comodo.comprimento / 0.43);
    
    const capasPorTrilho = ((tamTrilhoCentimetros)-0.15) / 0.19;
    const totalCapasComodo = Math.round(capasPorTrilho * qtdTrilhos);

    totalCapasCasa += totalCapasComodo;

    if (qtdTrilhos > 0) {
        if (agrupamentoTrilhos[tamTrilhoMetros]) {
            agrupamentoTrilhos[tamTrilhoMetros] += qtdTrilhos;
        } else {
            agrupamentoTrilhos[tamTrilhoMetros] = qtdTrilhos;
        }
    }

    const divComodo = document.createElement('div');
    divComodo.className = 'comodo-resultado';
    divComodo.innerHTML = `
        <h4>${comodo.nome}</h4>
        <p>• Trilhos necessários neste cômodo: <strong>${qtdTrilhos} unidades</strong> com <strong>${tamTrilhoMetros} mts</p>
        <p>• Capas necessárias neste cômodo: <strong>${totalCapasComodo} unidades</strong></p>
    `;
    containerDetalhes.appendChild(divComodo);
});

    const listaTrilhosUI = document.getElementById('lista-trilhos-totais');
    listaTrilhosUI.innerHTML = '';

    for (const [tamanho, MathQuantidade] of Object.entries(agrupamentoTrilhos)) {
        const li = document.createElement('li');
        li.innerHTML = `Trilho de <strong>${tamanho} mts</strong>: <strong>${MathQuantidade} peças</strong>`;
        listaTrilhosUI.appendChild(li);
    }

    document.getElementById('total-geral-capas').innerText = totalCapasCasa;

    const secaoRelatorio = document.getElementById('secao-relatorio');
    secaoRelatorio.style.display = 'block';
    secaoRelatorio.scrollIntoView({ behavior: 'smooth' });
}*/
/////

    function gerarRelatorio() {
    if (listaComodos.length === 0) {
        alert("Adicione pelo menos um cômodo para gerar o relatório.");
        return;
    }

    const nomeCasa = document.getElementById('nome-casa').value || "Obra Sem Nome";
    document.getElementById('titulo-relatorio').innerText = `Relatório de Materiais: ${nomeCasa}`;

    const containerDetalhes = document.getElementById('detalhes-comodos');
    containerDetalhes.innerHTML = '';

    let totalCapasCasa = 0;
    let m2TotalCasa = 0; 
    let agrupamentoTrilhos = {}; 

    listaComodos.forEach(comodo => {
        // --- MATEMÁTICA ---
        //const tamTrilhoMetros = comodo.largura.toFixed(2);
        const tamTrilhoMetros = (comodo.largura) + 0.15; 
        const qtdTrilhos = Math.round(comodo.comprimento / 0.43); 
        
        const capasPorTrilho = comodo.largura / 0.19; 
        const totalCapasComodo = Math.round(capasPorTrilho * qtdTrilhos);
        
        const m2Comodo = comodo.largura * comodo.comprimento; 

        // Acumuladores gerais
        totalCapasCasa += totalCapasComodo;
        m2TotalCasa += m2Comodo;

        if (qtdTrilhos > 0) {
            if (agrupamentoTrilhos[tamTrilhoMetros]) {
                agrupamentoTrilhos[tamTrilhoMetros] += qtdTrilhos;
            } else {
                agrupamentoTrilhos[tamTrilhoMetros] = qtdTrilhos;
            }
        }

        // Visual do cômodo
        const divComodo = document.createElement('div');
        divComodo.className = 'comodo-resultado';
        divComodo.innerHTML = `
            <h4>${comodo.nome} <span style="font-size: 13px; color: #7f8c8d; font-weight: normal;">(${comodo.largura.toFixed(2)}m x ${comodo.comprimento.toFixed(2)}m = ${m2Comodo.toFixed(2)}m²)</span></h4>
            <p>• Trilhos necessários: <strong>${qtdTrilhos} unidades</strong> com <strong>${tamTrilhoMetros} mts</strong> (largura do vão + 15cm)</p>
            <p>• Capas necessárias neste cômodo: <strong>${totalCapasComodo} unidades</strong></p>
        `;
        containerDetalhes.appendChild(divComodo);
    });

    // --- RENDERIZAR TOTAIS CONSOLIDADOS DA CASA ---
    const listaTrilhosUI = document.getElementById('lista-trilhos-totais');
    listaTrilhosUI.innerHTML = '';

    for (const [tamanho, quantidade] of Object.entries(agrupamentoTrilhos)) {
        const li = document.createElement('li');
        li.innerHTML = `Trilho de <strong>${tamanho} mts</strong>: <strong>${quantidade} peças</strong>`;
        listaTrilhosUI.appendChild(li);
    }

    // --- AJUSTE SOLICITADO: REORGANIZAÇÃO DO BLOCO TOTAL ---
    const totalBox = document.querySelector('.total-box');
    
    // Limpa a estrutura antiga do bloco para reconstruir na ordem correta
    totalBox.innerHTML = `
        <h3>Resumo Consolidado da Casa</h3>
        <p id="pdf-total-m2" style="margin-bottom: 15px; font-size: 16px;">
            Área Total de Construção: <strong style="color: #2980b9;">${m2TotalCasa.toFixed(2)} m²</strong>
        </p>
        <h4>Trilhos Necessários:</h4>
        <ul id="lista-trilhos-totais"></ul>
        <h4>Total Geral de Capas:</h4>
        <p><strong id="total-geral-capas" style="font-size: 24px; color: #27ae60;">0</strong> unidades</p>
    `;

    // Como limpamos a estrutura acima, precisamos reinserir os itens da lista de trilhos nela
    const novaListaTrilhosUI = document.getElementById('lista-trilhos-totais');
    for (const [tamanho, quantidade] of Object.entries(agrupamentoTrilhos)) {
        const li = document.createElement('li');
        li.innerHTML = `Trilho de <strong>${tamanho} mts</strong>: <strong>${quantidade} peças</strong>`;
        novaListaTrilhosUI.appendChild(li);
    }

    // Atualiza o número final de capas
    document.getElementById('total-geral-capas').innerText = totalCapasCasa;

    // Mostra a seção
    const secaoRelatorio = document.getElementById('secao-relatorio');
    secaoRelatorio.style.display = 'block';
    secaoRelatorio.scrollIntoView({ behavior: 'smooth' });
}

////

// --- ADIÇÃO: SALVAR NO BANCO LOCAL (LOCALSTORAGE) ---
function salvarCasaAtual() {
    const nomeCasa = document.getElementById('nome-casa').value.trim();
    if (!nomeCasa) {
        alert("Digite um nome para a casa antes de salvar.");
        return;
    }
    if (listaComodos.length === 0) {
        alert("Adicione pelo menos um cômodo antes de salvar a casa.");
        return;
    }

    // Pega o banco já existente ou cria um vazio
    let bancoCasas = JSON.parse(localStorage.getItem('bancoCasas')) || {};
    
    // Salva os dados associados ao nome da casa
    bancoCasas[nomeCasa] = listaComodos;
    localStorage.setItem('bancoCasas', JSON.stringify(bancoCasas));

    alert(`Casa "${nomeCasa}" salva com sucesso!`);
    atualizarDropdownHistorico();
}

function atualizarDropdownHistorico() {
    const select = document.getElementById('historico-casas');
    select.innerHTML = '<option value="">-- Selecione para abrir --</option>';

    let bancoCasas = JSON.parse(localStorage.getItem('bancoCasas')) || {};

    for (let nomeCasa in bancoCasas) {
        const option = document.createElement('option');
        option.value = nomeCasa;
        option.textContent = nomeCasa;
        select.appendChild(option);
    }
}

function carregarCasaSalva() {
    const select = document.getElementById('historico-casas');
    const nomeCasaSelecionada = select.value;

    if (!nomeCasaSelecionada) return;

    let bancoCasas = JSON.parse(localStorage.getItem('bancoCasas')) || {};
    
    listaComodos = bancoCasas[nomeCasaSelecionada];
    document.getElementById('nome-casa').value = nomeCasaSelecionada;
    
    atualizarTabela();
    document.getElementById('secao-relatorio').style.display = 'none'; // Reseta relatório antigo
    alert(`Obra "${nomeCasaSelecionada}" carregada! Clique em "Gerar Relatório Final" para recalcular.`);
}

function limparTudo() {
    listaComodos = [];
    //document.getElementById('nome-casa').value = 'Nova Obra';
    document.getElementById('nome-casa').value = '';
    document.getElementById('historico-casas').value = '';
    atualizarTabela();
    document.getElementById('secao-relatorio').style.display = 'none';
    document.getElementById('nome-casa').focus();
}

function exportarPDF() {     // ÚLTIMA MUDANÇA
    window.print();
}

function excluirCasaSelecionada() {
    const select = document.getElementById('historico-casas');
    const nomeCasaSelecionada = select.value;

    if (!nomeCasaSelecionada) {
        alert("Por favor, selecione uma casa salva na lista para poder apagá-la.");
        return;
    }

    // Confirmação para o usuário não apagar sem querer
    if (confirm(`Tem certeza que deseja apagar a casa "${nomeCasaSelecionada}" permanentemente?`)) {
        let bancoCasas = JSON.parse(localStorage.getItem('bancoCasas')) || {};
        
        // Deleta apenas a casa selecionada do banco
        delete bancoCasas[nomeCasaSelecionada];
        
        // Salva o banco atualizado de volta no navegador
        localStorage.setItem('bancoCasas', JSON.stringify(bancoCasas));
        
        alert(`Casa "${nomeCasaSelecionada}" excluída com sucesso!`);
        
        // Reseta a tela e atualiza a lista
        limparTudo();
        atualizarDropdownHistorico();
    }
}

function limparTodoHistorico() {
    // Confirmação de segurança
    if (confirm("ATENÇÃO: Você tem certeza que deseja apagar TODAS as casas salvas do histórico? Esta ação não pode ser desfeita.")) {
        // Remove a chave inteira do banco de dados do navegador
        localStorage.removeItem('bancoCasas');
        
        alert("Todo o histórico de casas foi apagado!");
        
        // Reseta a tela e atualiza a lista
        limparTudo();
        atualizarDropdownHistorico();
    }
}