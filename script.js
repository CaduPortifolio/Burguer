const cardapio = document.querySelector("#cardapio");
const desconto = document.querySelector("#desconto");
const total = document.querySelector("#total");
const veganos = document.querySelector("#veganos");
let ul = document.querySelector("ul");



function mostrar(priceArray){
    let li = '';
    priceArray.forEach(element => {
   
    li += `<li>
                <img src=${element.src} alt="hamburguer">
                <p>${element.name}</p>
                <p id="valor">R$ ${element.price}</p>
            </li>`
    
})
    ul.innerHTML = li;
}

function desconto10(){
    const desc = menuOptions.map(element => ({
        ...element,
        price: element.price * 0.9
    }))
    
    mostrar(desc)
    
}

function conta(){
    li = " "
    const totalprice = menuOptions.reduce((acc, element) => acc + element.price, 0)

   li = `<li>
                <img src=./../img/cash.jpeg alt="hamburguer">
                <p>SubTotal</p>
                <p id="valor">R$ ${totalprice.toFixed(2)}</p>
            </li>
            <li>
                <img src=./../img/desconto.jpeg alt="hamburguer">
                <p>Desconto</p>
                <p id="valor">R$ ${(totalprice*0.1).toFixed(2)}</p>
            </li>
            <li>
                <img src=./../img/pg.jpeg alt="hamburguer">
                <p>Total à Pagar</p>
                <p id="valor">R$ ${(totalprice*0.9).toFixed(2)}</p>
            </li>`
   ul.innerHTML = li
}

function filtro(){
    const filtrar = menuOptions.filter(item => (item.vegan)? true : false)
    mostrar(filtrar)
}

cardapio.addEventListener("click", () => mostrar(menuOptions));
desconto.addEventListener("click", desconto10);
total.addEventListener("click", conta);
veganos.addEventListener("click", filtro)
