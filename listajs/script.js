let listaDeNomes = [];

    function adicionarAluno() {
      const nomeInput = document.getElementById("nomeAluno");
      const nome = nomeInput.value.trim();
      const mensagem = document.getElementById("mensagem");
      const botaoAdicionar = document.getElementById("btnAdicionar");

      if (nome === "") {
        mensagem.textContent = "Digite um nome válido!";
        return;
      }

      if (listaDeNomes.length < 5) {
        listaDeNomes.push(nome);
        mensagem.textContent = `Aluno "${nome}" adicionado com sucesso! (${listaDeNomes.length}/5)`;
        nomeInput.value = "";
        nomeInput.focus();
      } else {
        mensagem.textContent = "Limite de 5 alunos atingido!";
        botaoAdicionar.disabled = true;
      }
    }

    function gerarLista() {
      const container = document.getElementById("listaContainer");
      container.innerHTML = ""; // limpa antes de gerar novamente

      if (listaDeNomes.length === 0) {
        container.innerHTML = "<p>Nenhum aluno foi adicionado ainda.</p>";
        return;
      }

      const ul = document.createElement("ul");

      for (let i = 0; i < listaDeNomes.length; i++) {
        const li = document.createElement("li");
        li.innerHTML = `${i + 1}. ${listaDeNomes[i]} <span class="presenca">[_____]</span>`;
        ul.appendChild(li);
      }

      container.appendChild(ul);
    }
 