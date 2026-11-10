// 1. REFERÊNCIAS DOS ELEMENTOS HTML
const prodForm = document.querySelector('#prod-form');
const prodName = document.querySelector('#prod-name');
const prodPrice = document.querySelector('#prod-price');
const prodQty = document.querySelector('#prod-qty');
const btnSubmit = document.querySelector('#btn-submit');

// Referenciando a tabela de produtos
const tableProductsBody = document.querySelector('#table-products-body');
let linhaProdutoEmEdicao = null;

if (prodForm) {
  prodForm.addEventListener('submit', saveData);
}

// Obter e salvar os dados
function saveData(e) {
  e.preventDefault();

  // Listar os values dos campos
  let nome = prodName.value.trim();
  let preco = Number.parseFloat(prodPrice.value).toFixed(2);
  let qty = Number.parseInt(prodQty.value) || 0;

  if (linhaProdutoEmEdicao) {
    // Modo Edição: Atualiza a linha existente

    const dados = obterDadosDaLinha(linhaProdutoEmEdicao);
    dados[1].textContent = nome;
    dados[2].textContent = 'R$ ' + preco;
    dados[3].textContent = qty;

    removerBotaoCancelar();
    linhaProdutoEmEdicao = null;
    alert('Produto editado com sucesso!');
    btnSubmit.innerHTML = 'Adicionar ao Estoque';
  } else {
    // Modo Cadastro: Cria uma nova linha
    const tr = document.createElement('tr');

    const idGerado = '#' + Math.floor(1000 + Math.random() * 9000);

    tr.innerHTML = `
            <td>${idGerado}</td>
            <td>${nome}</td>
            <td>R$ ${preco}</td>
            <td>${qty}</td>
            <td>
                <button type="button" class="btn btn-excluir">Excluir</button>
                <button type="button" class="btn btn-editar">Editar</button>
            </td>
        `;

    tableProductsBody.appendChild(tr);

    // Adiciona os eventos nos botões recém-criados
    const btnExcluir = tr.querySelector('.btn-excluir');
    const btnSubmit = tr.querySelector('.btn-editar');

    btnExcluir.addEventListener('click', () => deletar(tr));
    btnSubmit.addEventListener('click', () => editar(tr));

    alert('Produto cadastrado com sucesso!');

    // cadastrar no localStorage
    salvarProdutos();
  }

  prodForm.reset();
}

function salvarProdutos() {
  const linha = tableProductsBody.querySelectorAll('tr');

  const dadosSalvos = localStorage.setItem('produto');

  if (dadosSalvos) {
    const produtos = [];

    linha.forEach((linha) => {
      const colunas = obterDadosDaLinha(linha);
      if (colunas && colunas.length >= 4) {
        produtos.push({
          id: colunas[0].textContent,
          nome: colunas[1].textContent,
          preco: colunas[2].textContent,
          qty: colunas[3].textContent,
        });
      }
    });
  }

  localStorage.setItem()

}

// Pegar as células da linha
function obterDadosDaLinha(tr) {
  return tr.querySelectorAll('td');
}

// Deletar Produto
function deletar(tr) {
  const celulas = obterDadosDaLinha(tr);
  const nomeProduto = celulas[1] ? celulas[1].textContent : '';

  const confirmDelete = confirm(
    `Tem certeza que gostaria de deletar o produto "${nomeProduto}"?`,
  );

  if (confirmDelete) {
    tr.remove();
    alert('Produto excluído com sucesso!');

    cancelEdit();
  }
}

// Editar Produto | coloca os dados de volta nos campos
function editar(tr) {
  linhaProdutoEmEdicao = tr;
  const dados = obterDadosDaLinha(tr);

  // Remove o "R$ " do preço antes de jogar de volta no input numrico
  const precoLimpo = dados[2].textContent.replace('R$ ', '');

  btnSubmit.innerHTML = 'Salvar';

  let btnCancel = prodForm.querySelector('.btn-cancel');

  if (!btnCancel) {
    btnCancel = document.createElement('button');
    btnCancel.classList.add('btn-cancel', 'bg-red');
    btnCancel.textContent = 'Cancelar';
    btnCancel.type = 'button';

    btnCancel.addEventListener('click', cancelEdit);
    prodForm.appendChild(btnCancel);
  }

  prodName.value = dados[1].textContent;
  prodPrice.value = precoLimpo;
  prodQty.value = dados[3].textContent;
}

function cancelEdit() {
  linhaProdutoEmEdicao = null;
  prodForm.reset();
  btnSubmit.innerHTML = 'Adicionar ao Estoque';
  removerBotaoCancelar();
}

function removerBotaoCancelar() {
  const btnCancel = prodForm.querySelector('.btn-cancel');

  if (btnCancel) {
    btnCancel.remove();
  }
}

const type = 'number';

document.querySelectorAll(`input[type="${type}"]`).forEach((input) => {
  input.addEventListener('input', (e) => {
    if (e.target.value !== '' && Number(e.target.value) < 0) {
      e.target.value = 0;
    }
  });
});
