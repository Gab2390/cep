const campos = ['cep', 'logradouro', 'bairro', 'cidade', 'uf'];

// Função para preencher o formulário
const preencherForm = (dados) => {
    document.getElementById('logradouro').value = dados.logradouro || '';
    document.getElementById('bairro').value = dados.bairro || '';
    document.getElementById('cidade').value = dados.localidade || dados.cidade || '';
    document.getElementById('uf').value = dados.uf || '';
};

// 1. Recuperar dados ao abrir a página
window.onload = () => {
    const salvo = localStorage.getItem('cadastroUsuario');
    if (salvo) {
        const dadosObj = JSON.parse(salvo);
        campos.forEach(id => {
            document.getElementById(id).value = dadosObj[id] || '';
        });
    }
};

// 2. Busca API ao sair do campo CEP
document.getElementById('cep').addEventListener('blur', (e) => {
    const cep = e.target.value.replace(/\D/g, '');
    if (cep.length === 8) {
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(res => res.json())
            .then(dados => {
                if (!dados.erro) preencherForm(dados);
                else alert("CEP não encontrado!");
            });
    }
});

// 3. Salvar Objeto no LocalStorage
document.getElementById('cadastro-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const info = {};
    campos.forEach(id => info[id] = document.getElementById(id).value);
    
    localStorage.setItem('cadastroUsuario', JSON.stringify(info));
    alert("Dados persistidos com sucesso!");
});