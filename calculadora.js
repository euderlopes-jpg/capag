// Funções para mostrar e esconder elementos
function mostrarFormulario(tipo) {
    // Esconde o menu de seleção
    document.querySelector('.selecao-tipo').style.display = 'none';
    
    // Esconde todos os formulários
    document.querySelectorAll('.formulario').forEach(form => {
        form.style.display = 'none';
    });
    
    // Mostra o formulário selecionado
    document.getElementById(`form-${tipo}`).style.display = 'block';
    
    // Esconde resultados anteriores
    document.getElementById('resultado').style.display = 'none';
}

function voltarMenu() {
    // Mostra o menu de seleção
    document.querySelector('.selecao-tipo').style.display = 'block';
    
    // Esconde todos os formulários
    document.querySelectorAll('.formulario').forEach(form => {
        form.style.display = 'none';
    });
    
    // Esconde resultados
    document.getElementById('resultado').style.display = 'none';
}

// Função para calcular Pessoa Física
function calcularPF() {
    // Pega os valores digitados
    const nome = document.getElementById('pf-nome').value;
    const renda = parseFloat(document.getElementById('pf-renda').value) || 0;
    const despesas = parseFloat(document.getElementById('pf-despesas').value) || 0;
    const dividas = parseFloat(document.getElementById('pf-dividas').value) || 0;
    const valorEmprestimo = parseFloat(document.getElementById('pf-valor').value) || 0;
    const prazo = parseInt(document.getElementById('pf-prazo').value) || 0;
    
    // Validações básicas
    if (!nome || renda <= 0 || valorEmprestimo <= 0 || prazo <= 0) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }
    
    // Taxa de juros (2% ao mês para exemplo)
    const taxaJuros = 0.02;
    
    // Calcula a parcela usando a fórmula Price
    const parcela = calcularParcela(valorEmprestimo, taxaJuros, prazo);
    
    // Calcula comprometimento de renda
    const rendaLiquida = renda - despesas - dividas;
    const novoComprometimento = ((dividas + parcela) / renda) * 100;
    
    // Define se foi aprovado (máximo 30% de comprometimento)
    const aprovado = novoComprometimento <= 30 && rendaLiquida > parcela;
    
    // Monta o resultado
    const resultado = {
        tipo: 'Pessoa Física',
        nome: nome,
        aprovado: aprovado,
        valorSolicitado: valorEmprestimo,
        parcela: parcela,
        prazo: prazo,
        taxaJuros: taxaJuros * 100,
        rendaLiquida: rendaLiquida,
        comprometimento: novoComprometimento,
        limiteRecomendado: rendaLiquida * 0.3
    };
    
    // Mostra o resultado
    mostrarResultado(resultado);
}

// Função para calcular Pessoa Jurídica
function calcularPJ() {
    const nome = document.getElementById('pj-nome').value;
    const faturamento = parseFloat(document.getElementById('pj-faturamento').value) || 0;
    const custos = parseFloat(document.getElementById('pj-custos').value) || 0;
    const dividas = parseFloat(document.getElementById('pj-dividas').value) || 0;
    const valorEmprestimo = parseFloat(document.getElementById('pj-valor').value) || 0;
    const prazo = parseInt(document.getElementById('pj-prazo').value) || 0;
    
    if (!nome || faturamento <= 0 || valorEmprestimo <= 0 || prazo <= 0) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }
    
    // Taxa de juros para PJ (1.8% ao mês)
    const taxaJuros = 0.018;
    
    const parcela = calcularParcela(valorEmprestimo, taxaJuros, prazo);
    const lucroOperacional = faturamento - custos;
    const novoComprometimento = ((dividas + parcela) / lucroOperacional) * 100;
    
    // PJ pode comprometer até 40% do lucro operacional
    const aprovado = novoComprometimento <= 40 && lucroOperacional > parcela;
    
    const resultado = {
        tipo: 'Pessoa Jurídica',
        nome: nome,
        aprovado: aprovado,
        valorSolicitado: valorEmprestimo,
        parcela: parcela,
        prazo: prazo,
        taxaJuros: taxaJuros * 100,
        rendaLiquida: lucroOperacional - dividas,
        comprometimento: novoComprometimento,
        limiteRecomendado: lucroOperacional * 0.4
    };
    
    mostrarResultado(resultado);
}

// Função para calcular Produtor Rural
function calcularRural() {
    const nome = document.getElementById('rural-nome').value;
    const receitaAnual = parseFloat(document.getElementById('rural-receita').value) || 0;
    const custosAnuais = parseFloat(document.getElementById('rural-custos').value) || 0;
    const dividasMensal = parseFloat(document.getElementById('rural-dividas').value) || 0;
    const valorEmprestimo = parseFloat(document.getElementById('rural-valor').value) || 0;
    const prazo = parseInt(document.getElementById('rural-prazo').value) || 0;
    
    if (!nome || receitaAnual <= 0 || valorEmprestimo <= 0 || prazo <= 0) {
        alert('Por favor, preencha todos os campos corretamente!');
        return;
    }
    
    // Taxa de juros rural (1.5% ao mês - subsidiada)
    const taxaJuros = 0.015;
    
    const parcela = calcularParcela(valorEmprestimo, taxaJuros, prazo);
    const lucroAnual = receitaAnual - custosAnuais;
    const lucroMensal = lucroAnual / 12;
    const novoComprometimento = ((dividasMensal + parcela) / lucroMensal) * 100;
    
    // Produtor rural pode comprometer até 35% da renda
    const aprovado = novoComprometimento <= 35 && lucroMensal > parcela;
    
    const resultado = {
        tipo: 'Produtor Rural',
        nome: nome,
        aprovado: aprovado,
        valorSolicitado: valorEmprestimo,
        parcela: parcela,
        prazo: prazo,
        taxaJuros: taxaJuros * 100,
        rendaLiquida: lucroMensal - dividasMensal,
        comprometimento: novoComprometimento,
        limiteRecomendado: lucroMensal * 0.35
    };
    
    mostrarResultado(resultado);
}

// Função para calcular a parcela (Sistema Price)
function calcularParcela(valor, taxa, prazo) {
    if (taxa === 0) {
        return valor / prazo;
    }
    
    const parcela = valor * (taxa * Math.pow(1 + taxa, prazo)) / (Math.pow(1 + taxa, prazo) - 1);
    return parcela;
}

// Função para mostrar o resultado
function mostrarResultado(dados) {
    const divResultado = document.getElementById('resultado');
    
    // Cria o HTML do resultado
    let html = `
        <h3>📊 Resultado da Simulação</h3>
        
        <div class="${dados.aprovado ? 'aprovado' : 'reprovado'}">
            ${dados.aprovado ? '✅ CRÉDITO APROVADO!' : '❌ CRÉDITO REPROVADO'}
        </div>
        
        <div class="info-linha">
            <span class="label">Tipo de Cliente:</span>
            <span class="valor">${dados.tipo}</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Nome:</span>
            <span class="valor">${dados.nome}</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Valor Solicitado:</span>
            <span class="valor">R$ ${formatarMoeda(dados.valorSolicitado)}</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Parcela Mensal:</span>
            <span class="valor">R$ ${formatarMoeda(dados.parcela)}</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Prazo:</span>
            <span class="valor">${dados.prazo} meses</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Taxa de Juros:</span>
            <span class="valor">${dados.taxaJuros.toFixed(1)}% ao mês</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Valor Total a Pagar:</span>
            <span class="valor">R$ ${formatarMoeda(dados.parcela * dados.prazo)}</span>
        </div>
        
        <div class="grafico-comprometimento">
            <h4>Comprometimento de Renda: ${dados.comprometimento.toFixed(1)}%</h4>
            <div class="barra-comprometimento">
                <div class="barra-preenchida" style="width: ${Math.min(dados.comprometimento, 100)}%; background-color: ${dados.comprometimento > 30 ? '#dc3545' : '#28a745'}">
                    ${dados.comprometimento.toFixed(1)}%
                </div>
            </div>
            <small>Máximo recomendado: 30%</small>
        </div>
        
        <div class="info-linha">
            <span class="label">Renda Disponível:</span>
            <span class="valor">R$ ${formatarMoeda(dados.rendaLiquida)}</span>
        </div>
        
        <div class="info-linha">
            <span class="label">Limite Recomendado de Parcela:</span>
            <span class="valor">R$ ${formatarMoeda(dados.limiteRecomendado)}</span>
        </div>
        
        ${!dados.aprovado ? `
            <div style="background-color: #fff3cd; padding: 15px; border-radius: 5px; margin-top: 20px;">
                <h4 style="color: #856404;">💡 Dicas para Aprovação:</h4>
                <ul style="margin-left: 20px; color: #856404;">
                    <li>Reduza o valor do empréstimo</li>
                    <li>Aumente o prazo de pagamento</li>
                    <li>Quite algumas dívidas existentes</li>
                    <li>Considere incluir um avalista</li>
                </ul>
            </div>
        ` : ''}
        
        <button class="btn-voltar" onclick="voltarMenu()" style="margin-top: 20px;">
            Nova Simulação
        </button>
    `;
    
    divResultado.innerHTML = html;
    divResultado.style.display = 'block';
    
    // Rola a página para mostrar o resultado
    divResultado.scrollIntoView({ behavior: 'smooth' });
}

// Função auxiliar para formatar valores em moeda
function formatarMoeda(valor) {
    return valor.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Função para limpar formulários ao voltar
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona evento para limpar formulários quando voltar ao menu
    const btnVoltar = document.querySelectorAll('.btn-voltar');
    btnVoltar.forEach(btn => {
        btn.addEventListener('click', function() {
            // Limpa todos os inputs
            document.querySelectorAll('input').forEach(input => {
                input.value = '';
            });
        });
    });
});
