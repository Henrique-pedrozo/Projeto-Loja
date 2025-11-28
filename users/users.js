const apiURL = 'https://dummyjson.com/users'; 
const userListElement = document.getElementById('users-list');

const formElement = document.getElementById('user-form'); 

async function loadUsers() {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        const users = data.users;

        users.forEach(user => {
            addUserToTable(
                user.firstName, 
                user.lastName,
                user.email,
                user.age,
                user.image
            );
        });
    } catch (error) {
        console.error("Erro ao buscar usuários: ", error);
        alert("Ops! Deu ruim na comunicação com o servidor.");
    }
}

function addUserToTable(nome, sobrenome, email, idade, fotoUrl) {
    const avatar = fotoUrl ? fotoUrl : 'https://via.placeholder.com/50';

    const row = document.createElement('tr'); 

    row.innerHTML = `
        <td><img src="${avatar}" alt="Foto" style="width: 50px; height: 50px; object-fit: cover; border-radius: 50%;"></td>
        <td>${nome} ${sobrenome}</td>
        <td>${email}</td>
        <td>${idade}</td>
        <td>
            <button onclick="removeUser(this)" style="background-color: #ff4d4d; color: white; border: none; padding: 5px 10px; cursor: pointer;">Excluir</button>
        </td>
    `;

    userListElement.appendChild(row);
}

formElement.addEventListener('submit', async function(event) {
    event.preventDefault(); 

    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const email = document.getElementById('email').value;
    const idade = document.getElementById('idade').value;
    const foto = document.getElementById('foto').value;

    if (typeof validateUserForm === "function") {
        if (!validateUserForm(nome, sobrenome, email, idade, foto)) {
            return; 
        }
    }

    try {
        const response = await fetch(apiURL + '/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                firstName: nome,
                lastName: sobrenome,
                age: idade,
                email: email
            })
        });

        if (response.ok) {
            addUserToTable(nome, sobrenome, email, idade, foto);
            formElement.reset();
            alert("Usuário adicionado com sucesso!");
        } else {
            alert("Erro na API: " + response.status);
        }

    } catch (error) {
        console.error("Erro:", error);
        addUserToTable(nome, sobrenome, email, idade, foto);
        formElement.reset();
        alert("Adicionado localmente (Erro na API)");
    }
});

function removeUser(buttonElement) {
    if (confirm("Tem certeza que deseja remover este usuário?")) {
        const row = buttonElement.parentElement.parentElement;
        row.remove();
    }
}

function validateUserForm(nome, sobrenome, email, idade, fotoUrl) {
    const idadeNum = Number(idade);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 


    if (!nome || nome.trim().length < 3 || nome.trim().length > 50) {
        alert("Erro: O nome deve ter entre 3 e 50 caracteres!");
        return false;
    }

    if (!sobrenome || sobrenome.trim().length < 3 || sobrenome.trim().length > 50) {
        alert("Erro: O sobrenome deve ter entre 3 e 50 caracteres!");
        return false;
    }
    
    if (!idade || idadeNum <= 0 || idadeNum >= 120) {
        alert("Erro: A idade tem que ser maior que 0 e menor que 120");
        return false;
    }

    if (!emailRegex.test(email)) {
        alert("Erro: Por favor, insira um e-mail válido (ex: joao@loja.com).");
        return false;
    }

    return true;
}

loadUsers();