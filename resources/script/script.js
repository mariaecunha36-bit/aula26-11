async function loadData(cep) {
    const RESPONSE = await fetch(`https://viacep.com.br/ws/${cep}/json/`)

    return await await RESPONSE.json()
}

let cepDigitado = Number(prompt("digite um cep: "))
let dados = await loadData(cepDigitado)


console.log(dados)

// mostrando dados do html

let body = document.querySelector("body")
body.innerHTML = 
`
<h1>Busque por Cep.</h1>
<h2>Resultado de sua busca:</h2>

<ul>
<li>${dados.cep}</l1>S
<li>${dados.logradoura}</li>
<li>${dados.complemento}</li>
<li>${dados.unidade}</li>
<li>${dados.bairro}</li>
<li>${dados.localidade}</li>
<li>${dados.uf}</li>
<li>${dados.estados}</li>
<li>${dados.regiao}</li>
<li>${dados.ddd}</li>
</ul>
`