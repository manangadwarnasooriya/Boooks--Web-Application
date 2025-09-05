
var productQty;

notifier = new AWN({
    position: "top-right" // Set position to top-right
});

async function loadSingleProduct() {

    let sliderSections = document.getElementsByClassName("range-slider");
    for (let x = 0; x < sliderSections.length; x++) {
        let sliders = sliderSections[x].getElementsByTagName("input");
        for (let y = 0; y < sliders.length; y++) {
            if (sliders[y].type === "range") {
                sliders[y].oninput = getVals;
                sliders[y].oninput();
            }
        }
    }




    const parameters = new URLSearchParams(window.location.search);

    if (parameters.has("pid")) {
        const pid = parameters.get("pid");
        const response = await fetch("LoadSingleProduct?pid=" + pid);

        if (response.ok) {
            const json = await response.json();
            const product = json.product;
            console.log(json);

            productQty = product.qty;

            document.getElementById("product-title").innerHTML = product.title;
            document.getElementById("product-publisher").innerHTML = product.publisher.name;
            document.getElementById("product-sku").innerHTML = product.id;
            document.getElementById("product-price").innerHTML = product.price;
            document.getElementById("product-description").innerHTML = product.description;
            document.getElementById("product-description-2").innerHTML = product.description;
            document.getElementById("product-description-3").innerHTML = product.description;
            document.getElementById("product-status").innerHTML = product.productStatus.name;
            document.getElementById("product-category").innerHTML = product.category.name;
            document.getElementById("mainImage").src = "product-images/" + product.id + "/image1.png";
            document.getElementById("mainImage2").src = "product-images/" + product.id + "/image2.png";
            document.getElementById("Image1").src = "product-images/" + product.id + "/image1.png";
            document.getElementById("Image2").src = "product-images/" + product.id + "/image2.png";
//
//
//            document.getElementById("image1_1").src = "product_images/" + product.id + "/image1.png";
//            document.getElementById("image2_1").src = "product_images/" + product.id + "/image2.png";
//            document.getElementById("image3_1").src = "product_images/" + product.id + "/image3.png";

            document.getElementById("add-to-cart").addEventListener("click", (e) => {
                addToCart(product.id, document.getElementById("pro-qunt").value);
                e.preventDefault();
            });


            loadRelatedProducts(json.relatedProductList);


        }
    } else {
        window.location = "index.html";
    }
}

function changeQuantity(amount, inputId) {
    const inputElement = document.getElementById(inputId);
    let currentValue = parseInt(inputElement.value);

    // Calculate the new value
    let newValue = currentValue + amount;

    // Ensure the value does not go below 1
    if (newValue < 1 || newValue > productQty) {
        newValue = 1;
    }

    // Update the input value
    inputElement.value = newValue;
}


var rProduct;
function loadRelatedProducts(arrayList) {

    rProduct = document.getElementById("r-product");

    console.log(arrayList);

    let rProductContainer = document.getElementById("rProductContainer");
    rProductContainer.innerHTML = "";
//    console.log("Hello");

    arrayList.forEach(relatedProduct => {

        let rProductClone = rProduct.cloneNode(true);

        rProductClone.querySelector("#view-r-product-details").href = "shop-details.html?pid=" + relatedProduct.id;
        rProductClone.querySelector("#r-product-title").innerHTML = relatedProduct.title;
        rProductClone.querySelector("#r-product-publisher").innerHTML = relatedProduct.publisher.name;
        rProductClone.querySelector("#r-product-price").innerHTML = relatedProduct.price;
//        rProductClone.querySelector("#r-product-img").src = "product_images/" + relatedProduct.id + "/image1.png";

        rProductContainer.append(rProductClone);
    });

    if ($('.book-slider').length > 0) {
        const bookSlider = new Swiper(".book-slider", {
            spaceBetween: 30,
            speed: 2000,
            loop: false,
            autoplay: {
                delay: 2000,
                disableOnInteraction: false,
            },
            breakpoints: {
                1499: {
                    slidesPerView: 5,
                },
                1399: {
                    slidesPerView: 4,
                },
                1199: {
                    slidesPerView: 3,
                },
                991: {
                    slidesPerView: 3,
                },
                767: {
                    slidesPerView: 2,
                },
                575: {
                    slidesPerView: 1,
                },
                0: {
                    slidesPerView: 1,
                },
            },
        });
    }
}

async  function addToCart(p_id, pqty) {

    console.log(p_id);

    const response = await fetch("AddToCart?pid=" + p_id + "&pqty=" + pqty);
    if (response.ok) {
        const json = await response.json();
        console.log(json);
        if (json.success) {
            notifier.success(json.message);
        }
    } else {
        notifier.alert("Server Error");
    }

}

function changeImage(thumbnail) {
    const mainImage = document.getElementById('mainImage');
    mainImage.src = thumbnail.src;

    // Highlight the active thumbnail
    const thumbnails = document.querySelectorAll('.thumbnail-img');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbnail.classList.add('active');
}

