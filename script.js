
const addBtn = document.querySelectorAll(".btn-add");

const cartItems = document.getElementById("cart-items");

const totalPrice = document.getElementById("total-price");

const deleteBtn = document.getElementById("btn-clean");


// Array pa´ guardar la informacion en el localStorage, si es la primera vez, se envia usando setItem() pero si ya esta guardado nada mas se llama el array guardado para manipularlo.

let saveThingi = [];

// El total para mostrar en el total de compras

let total = 0 ;

const storedData = localStorage.getItem("cartItems");


function paintItems (name, price) {

     const deleteProduct = document.createElement("button");

                    deleteProduct.innerText = "X";
                    deleteProduct.className = "Btnon";
                    deleteProduct.style.cursor = "pointer" ;
                    deleteProduct.dataset.price = price;

                    console.log(deleteProduct.dataset.price)

                    const newItem = document.createElement("li");
                    newItem.innerText = `${name} - $${price}`;
                    console.log(newItem);
                    cartItems.appendChild(newItem);
                    newItem.appendChild(deleteProduct);

 }

if (localStorage.getItem("cartItems")){

          console.log("Sisa´, funciono´");
       saveThingi = JSON.parse(storedData);  
 
      saveThingi.map((items)=>{
                     paintItems(items.name, items.price);
                    total += Number(items.price);

                              totalPrice.innerText = total;

      })


}else{

          console.log("No");

}

deleteBtn.addEventListener("click", () => {

localStorage.clear();
          total = 0 ;
totalPrice.innerText = 0;

cartItems.replaceChildren();

} );

addBtn.forEach((btns) =>{


          btns.addEventListener("click",()=>{

                    let infoItems = {
                              name: btns.dataset.name,
                              price: btns.dataset.price
                    };

                    saveThingi.push(infoItems);

                    console.log(saveThingi);

                    localStorage.setItem("cartItems", JSON.stringify(saveThingi));
 

                    paintItems(btns.dataset.name, btns.dataset.price);
                    

                    total += Number(btns.dataset.price);

totalPrice.innerText = total;


                    console.log(total)
          });

})

cartItems.addEventListener("click", (e) => { 
 
      if (e.target.classList.contains("Btnon")) {

        const itemClicked = e.target.parentElement;

        const indice = Array.from(cartItems.children).indexOf(itemClicked);

        saveThingi.splice(indice, 1);

        localStorage.setItem("cartItems", JSON.stringify(saveThingi));

        console.log(storedData);

        console.log(indice + "" + "this is the indice")
          
          itemClicked.remove();

          total -= Number(e.target.dataset.price);      
                    totalPrice.innerText = total;

          console.log(itemClicked);
      }
 
 })


 