const apiURL = 'https://dummyjson.com/products';
const productListElement = document.getElementById('products-list');
const formElement = document.getElementById('product-form');


async function loadProducts() {
    const response = await fetch(apiURL);
    const data = await response.json();
    const products = data.products;

    products.forEach(product => {
        addProductToTable(
            product.title,
            product.brand,
            product.category,
            product.price,
            product.thumbnail
        );
    });
}

function addProductToTable(titulo, marca, categoria, preco, fotoUrl) {
    const img = fotoUrl ? fotoUrl : 'https://via.placeholder.com/50';

    const row = document.createElement('tr');
    row.innerHTML = `
        <td><img src="${img}" alt="${titulo}" style="width: 50px; height: 50px; object-fit: cover;"></td>
        <td>${titulo}</td>
        <td>${marca} <br> <small>(${categoria})</small></td>
        <td>R$ ${parseFloat(preco).toFixed(2)}</td> <td>
            <button onclick="removeProduct(this)" style="background-color: #ff4d4d; color: white; border: none; padding: 5px;">Excluir</button>
        </td>
    `;
    productListElement.appendChild(row);
}

function validateProductForm(titulo, marca, categoria, preco, descricao, fotoUrl) {
    const textos = [titulo, marca, categoria, descricao];
    for (let texto of textos) {
        if (!texto || texto.trim().length < 3 || texto.trim().length > 50) {
            alert("Erro: Campos de texto devem ter entre 3 e 50 caracteres.");
            return false;
        }
    }

    const precoNum = Number(preco);
    if (!preco || precoNum <= 0 || precoNum >= 120) {
        alert("Erro: O preço deve ser positivo e menor que 120.");
        return false;
    }

    if (fotoUrl && fotoUrl.trim() !== "") {
        try { new URL(fotoUrl); } catch (_) {
            alert("URL de foto inválida.");
            return false;
        }
    }

    return true;
}

formElement.addEventListener('submit', async function (event) {
    event.preventDefault();


    const titulo = document.getElementById('titulo').value;
    const marca = document.getElementById('marca').value;
    const categoria = document.getElementById('categoria').value;
    const preco = document.getElementById('preco').value;
    const descricao = document.getElementById('descricao').value;
    const foto = document.getElementById('foto').value;

    if (!validateProductForm(titulo, marca, categoria, preco, descricao, foto)) {
        return;
    }

    try {
        const response = await fetch(apiURL + '/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: titulo,
                brand: marca,
                category: categoria,
                price: preco,
                description: descricao
            })
        });

        if (response.ok) {
            addProductToTable(titulo, marca, categoria, preco, foto);
            formElement.reset();
            alert("Produto cadastrado!");
        }
    } catch (error) {
        addProductToTable(titulo, marca, categoria, preco, foto);
    }
});


function removeProduct(btn) {
    if (confirm("Remover este produto?")) {
        btn.parentElement.parentElement.remove();
    }
}

loadProducts();