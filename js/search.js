async function loadFeatures() {

    searchProducts(0);

    const response = await fetch(
            "LoadFeatures",
            );

    if (response.ok) {

        const json = await response.json();

        const categoryList = json.categoryList;
        const publisherList = json.publisherList;
        const conditionList = json.conditionList;

        loadSelect("categorySP", categoryList, ["id", "name"])
        loadSelect("publisherSP", publisherList, ["id", "name"])
        loadSelect("conditionSP", conditionList, ["id", "name"])

    } else {
        alert("Please try again later.");
    }

}

function loadSelect(selectTagId, list, propertyArray) {
    const SelectTag = document.getElementById(selectTagId);
    list.forEach(item => {
        let optionTag = document.createElement("option");
        optionTag.value = item[propertyArray[0]];
        optionTag.innerHTML = item[propertyArray[1]];
        SelectTag.appendChild(optionTag);
    });
}

async function searchProducts(firstResult) {

    //get search data

    let categorySelect = document.getElementById('categorySP');
    let category = categorySelect.options[categorySelect.selectedIndex].text;

    let publisherSelect = document.getElementById('publisherSP');
    let publisher = publisherSelect.options[publisherSelect.selectedIndex].text;

    let conditionSelect = document.getElementById('conditionSP');
    let condition = conditionSelect.options[conditionSelect.selectedIndex].text;

    let searchText = document.getElementById('searchSP').value;
    let priceValue1 = document.getElementById('minSP').value;
    let priceValue2 = document.getElementById('maxSP').value;

    const data = {
        firstResult: firstResult,
        category: category,
        publisher: publisher,
        condition: condition,
        searchText: searchText,
        priceValue1: priceValue1,
        priceValue2: priceValue2
    };

    const response = await fetch("SearchProducts", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {
        const json = await response.json();
        // console.log(json);
        updateProductView(json);
        // currentPage = 0;
    } else {
        alert("Try again later");
    }
}

var st_product = document.getElementById("st-product");
var st_pagination_button = document.getElementById("st-pagination-button");

var currentPage = 0;

function updateProductView(json) {

    let st_product_container = document.getElementById("st-product-container");

    st_product_container.innerHTML = "";

    json.productList.forEach(product => {
        let st_product_clone = st_product.cloneNode(true);

        //update cards
        st_product_clone.querySelector("#st-product-a-1").href = "shop-details.html?pid=" + product.id;
        st_product_clone.querySelector("#st-product-img-1").src = "product-images/" + product.id + "/image1.png";
        st_product_clone.querySelector("#st-product-title-1").innerHTML = product.title;
        st_product_clone.querySelector("#st-product-price-1").innerHTML = "Rs. " + new Intl.NumberFormat(
                "en-US",
                {
                    minimumFractionDigits: 2
                }
        ).format(product.price);

        st_product_container.appendChild(st_product_clone);

    });

    //start pagination
    let st_pagination_container = document.getElementById("st-pagination-container");
    st_pagination_container.innerHTML = "";

    let product_count = json.allProductCount;
    const product_per_page = 2;

    let pages = Math.ceil(product_count / product_per_page);

    //add previous button
    if (currentPage != 0) {
        let st_pagination_button_clone_prev = st_pagination_button.cloneNode(true);
        st_pagination_button_clone_prev.innerHTML = "<a class='previous' href='#'>Previous</a>";

        st_pagination_button_clone_prev.addEventListener("click", e => {
            currentPage--;
            searchProducts(currentPage * 2);
        });

        st_pagination_container.appendChild(st_pagination_button_clone_prev);
    }

    //add page buttons
    for (let i = 0; i < pages; i++) {
        let st_pagination_button_clone = st_pagination_button.cloneNode(true);
        st_pagination_button_clone.innerHTML = `<a class="page-numbers" href="#">${i + 1}</a>`;

        st_pagination_button_clone.addEventListener("click", e => {
            currentPage = i;
            searchProducts(i * 2);
        });

        if (i === currentPage) {
            st_pagination_button_clone.className = "active-btn";
        } else {
            st_pagination_button_clone.className = "page-numbers";
        }

        st_pagination_container.appendChild(st_pagination_button_clone);
    }

    //add Next button
    if (currentPage != (pages - 1)) {
        let st_pagination_button_clone_next = st_pagination_button.cloneNode(true);
        st_pagination_button_clone_next.innerHTML = "<a class='next' href='#'>Next</a>";

        st_pagination_button_clone_next.addEventListener("click", e => {
            currentPage++;
            searchProducts(currentPage * 2);
        });

        st_pagination_container.appendChild(st_pagination_button_clone_next);
    }

}