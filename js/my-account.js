// Initialize Awesome Notifications
const notifier = new AWN({
    position: "top-right" // Set position to top-right
});


async function loadFeatures() {

    const response = await fetch(
            "LoadFeatures",
            );

    if (response.ok) {

        const json = await response.json();

        const conditionList = json.conditionList;
        const publisherList = json.publisherList;
        const categoryList = json.categoryList;

        document.getElementById("usernameSET").innerHTML = json.user.username;
        document.getElementById("emailSET").innerHTML = json.user.email;

        loadSelect("conditionAP", conditionList, ["id", "name"])
        loadSelect("publisherAP", publisherList, ["id", "name"])
        loadSelect("categoryAP", categoryList, ["id", "name"])

    } else {
        alert("Please try again later");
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

async function productListing() {

    const titleAP = document.getElementById("titleAP");
    const descriptionAP = document.getElementById("descriptionAP");
    const priceAP = document.getElementById("priceAP");
    const quantityAP = document.getElementById("quantityAP");
    const conditionAP = document.getElementById("conditionAP");
    const publisherAP = document.getElementById("publisherAP");
    const categoryAP = document.getElementById("categoryAP");
    const image1AP = document.getElementById("image1AP");
    const image2AP = document.getElementById("image2AP");


    const data = new FormData();
    data.append("titleAP", titleAP.value);
    data.append("descriptionAP", descriptionAP.value);
    data.append("priceAP", priceAP.value);
    data.append("quantityAP", quantityAP.value);
    data.append("conditionAP", conditionAP.value);
    data.append("publisherAP", publisherAP.value);
    data.append("categoryAP", categoryAP.value);

    data.append("image1AP", image1AP.files[0]);
    data.append("image2AP", image2AP.files[0]);

    const response = await fetch(
            "ProductListing",
            {
                method: "POST",
                body: data
            }
    );

    if (response.ok) {

        const json = await response.json();
alert(json.message);
        if (json.success) {

            titleAP.value = "";
            descriptionAP.value = 0;
            priceAP.value = "";
            quantityAP.value = 1;
            conditionAP.value = 0;
            publisherAP.value = 0;
            categoryAP.value = 0;
            image1AP.value = null;
            image2AP.value = null;


            notifier.success(json.message);

        } else {
            notifier.warning(json.message);
        }

    } else {
        alert("Please try again later");
    }

}

async function logOut() {

    const response = await fetch("SignOut");
    window.location.reload();

}