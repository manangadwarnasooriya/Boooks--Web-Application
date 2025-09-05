

async function verifyAccount() {

    const user_DTO = {
        verification: document.getElementById("codeV").value,
    };

    const response = await fetch(
            "Verification",
            {
                method: "POST",
                body: JSON.stringify(user_DTO),
                headers: {
                    "Content-type": "application/json"
                }
            }
    );

    if (response.ok) {

        const json = await response.json();

        if (json.success) {
            notifier.success(json.message);
            window.location = "index.html";
        } else {
            notifier.warning(json.message);
        }

    } else {
        alert("Please try again later");
    }

}