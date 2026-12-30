const API = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=';

let DrinkCount = 0;



const loadAllProduct = (searchText, exactFirst = false) => {
    const query = searchText.replaceAll("’", "'").replaceAll("‘", "'");
    const apiText = query.split("'").sort((a, b) => b.length - a.length)[0].trim();

    fetch(API + encodeURIComponent(apiText))
        .then(response => response.json())
        .then(data => {
            const all = Array.isArray(data.drinks) ? data.drinks : [];
            const matched = all.filter(drink =>
                drink.strDrink.toLowerCase().includes(query.toLowerCase())
            );
            const exact = matched.filter(drink =>
                drink.strDrink.toLowerCase() === query.toLowerCase()
            );
            const result = exactFirst && exact.length ? exact : matched;
            displayproduct(result.length ? result : null);
        })
        .catch((error) => {
            console.log(error);
            document.getElementById("product-container").innerHTML =
                "<h2> Could not load drinks. Check your internet </h2>";
        });

        document.getElementById("search-btn").addEventListener("click", () => {
    const text = document.getElementById("search-input").value.trim();
    loadAllProduct(text || "margarita", text !== "");
});
};



const displayproduct = (products) =>{
    const product_container = document.getElementById("product-container");
    
    
    product_container.innerHTML = "";

    if(!Array.isArray(products)){
        product_container.innerHTML = "<h2> Not Found </h2>";
        return;
    }

    products.forEach(product => {
        console.log(product);
        const div = document.createElement("div");
        
        div.classList.add("card");

        div.innerHTML = `
        <img class="card-img" src =${product.strDrinkThumb} alt = "${product.strDrink}" />
        <h3>${product.strDrink}</h3>
        <p><b>Category:</b> ${product.strCategory}</p>
        <p><b>Instructions:</b> ${(product.strInstructions || "").slice(0,15)}...</p>
        <button class = "add-btn">Add to Group</button>
        <button class = "details-btn">Details</button>
        
        `;

        div.querySelector(".add-btn").addEventListener("click", (event) =>{
            addToGroup(product, event.target);
        });
        div.querySelector(".details-btn"). addEventListener("click", () => showDetails(product));

        product_container.appendChild(div);
    });
};




const addToGroup = (product,button) => {
    if(button.disabled){
        return;
    }

    if (DrinkCount >= 7) {
        alert("You can not add more than 7 drinks to a group");
        return;
    }

    DrinkCount++;

    document.getElementById("drink-count").innerText = DrinkCount;

    const li = document.createElement("div");
    li.classList.add("group-item");

    li.innerHTML = `
        <span>${DrinkCount}</span>
        <img src="${product.strDrinkThumb}" alt="${product.strDrink}">
        <span>${product.strDrink}</span>
    `;

    document.getElementById("group-list").appendChild(li);
    button.innerText = "Already Selected";
    button.disabled = true;
};




const showDetails = (product)=>{
    const ingredients = [];
    for(let i = 1; i<=15; i++)
    {
        if (product["strIngredient" +i]){
            ingredients.push(product["strIngredient" + i]);
        }
    }

    document.getElementById("modal-body").innerHTML = `
        <img src =${product.strDrinkThumb} alt = "${product.strDrink}" />
        <h3>${product.strDrink}</h3>
        <p><b>Category:</b> ${product.strCategory}</p>
        <p><b>Type:</b>${product.strAlcoholic}</p>
        <p><b>Glass:</b>${product.strGlass}</p>
        <p><b>Ingredients:</b>${ingredients.join(", ")}</p>
        <p><b>Instructions:</b>${product.strInstructions}</p>
      `;   
      document.getElementById("modal").style.display = "flex";
};

document.getElementById("close-btn").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});


document.getElementById("search-btn").addEventListener("click", () => {
    const text = document.getElementById("search-input").value.trim();
    loadAllProduct(text || "margarita");
});



document.getElementById("search-input")
.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        document.getElementById("search-btn").click();
    }
});





loadAllProduct("margarita");