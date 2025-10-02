document.addEventListener('DOMContentLoaded', loadUsers);
const id = document.querySelector('#hidden')

const botao = document.getElementById('botao');

botao.addEventListener("click", async function (event) {
  event.preventDefault();
  const teste_id = id.value;
  const nome = document.getElementById('nome').value;
  const descricao = document.getElementById('descricao').value;
  const preco = document.getElementById('preco').value;
  const quantidade = document.getElementById('quantidade_estoque').value;
  const categoria = document.getElementById('categoria').value;
  if (teste_id) {
    try {
      await fetch(`http://192.168.1.115:3000/api/produtos/${teste_id}`, {
        method: 'PUT',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: nome,
          descricao: descricao,
          preco: preco,
          quantidade_estoque: quantidade,
          categoria: categoria
        })
      });
      alert("CADASTRADO COM SUCESSO!")
      loadUsers();

    } catch (error) {
      console.error("Erro ao cadastrar", error);
      alert('erro')
    }
  }
  else {
    try {
      const produ = await fetch('http://192.168.1.115:3000/api/produtos', {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: nome,
          descricao: descricao,
          preco: preco,
          quantidade_estoque: quantidade,
          categoria: categoria
        })
      });
      alert("CADASTRADO COM SUCESSO!")
      loadUsers();

    } catch (error) {
      console.error("Erro ao cadastrar", error);
      alert('erro')
    }
  }
});

async function loadUsers() {
  const container = document.getElementById("cardContainer");
  container.innerHTML = "";

  try {
    const response = await fetch('http://192.168.1.115:3000/api/produtos');
    const produtos = await response.json();

    if (!Array.isArray(produtos) || produtos.length === 0) {
      container.innerHTML = "<p style='color:white;text-align:center;'>Nenhum produto cadastrado </p>";
      return;
    }

    produtos.forEach(produto => {
      const card = document.createElement("div");
      card.classList.add("produto-card");

      card.innerHTML = `
              
              <p><strong>Nome:</strong> ${produto.nome}</p>
              <p><strong>Descrição:</strong> ${produto.descricao}</p>
              <p><strong>Preço:</strong> ${produto.preco}</p>
              <p><strong>Quantidade:</strong> ${produto.quantidade_estoque}</p>
              <p><strong>Categoria:</strong> ${produto.categoria}</p>
              <button onclick="excluirproduto('${produto.id}')">Excluir</button>
              <button class="editar">Editar</button>
          `;

      container.appendChild(card);
      card.querySelector('.editar').addEventListener('click', () => {
        id.value = produto.id;
        document.getElementById('nome').value = produto.nome;
        document.getElementById('descricao').value = produto.descricao;
        document.getElementById('preco').value = produto.preco;
        document.getElementById('quantidade_estoque').value = produto.quantidade_estoque;
        document.getElementById('categoria').value = produto.categoria;
        window.scrollTo(0, 0),
          loadUsers();
      })
    })
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
    container.innerHTML = "<p>Erro ao carregar produtos.</p>";
  }
}

async function excluirproduto(id_produto) {
  await fetch(`http://192.168.1.115:3000/api/produtos/${id_produto}`, { method: 'DELETE' });
  loadUsers();
}
