if (document.getElementById("main")) {
    const main = document.getElementById("main");

    function buatcard(id, nama, ctg, price, desc) {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.id = id;

        card.innerHTML = `
            <div class="title">
                <p>${nama}</p>
            </div>

            <div class="content">
                <div class="categori">
                    <p class="ctitle">Category : </p>
                    <p class="cmain">${ctg}</p>
                </div>

                <div class="categori1">
                    <p class="ctitle">Price : </p>
                    <p class="cmain2">${price}</p>
                </div>

                <div class="categori2">
                    <p class="ctitle">Desc : </p>
                    <p class="cmain1">${desc}</p>
                </div>
            </div>

            <div class="footer">
                <img src="foto/Text.jpg" alt="Delete" class="btnDelete">
            </div>
        `;

        const delBtn = card.querySelector(".btnDelete");
        delBtn.addEventListener("click", () => deleteCard(id));

        return card;
    }

    function deleteCard(id) {
        let list = JSON.parse(localStorage.getItem("produkList")) || [];

        const updated = list.filter(item => item.id !== id);

        localStorage.setItem("produkList", JSON.stringify(updated));

        const card = document.querySelector(`.card[data-id="${id}"]`);
        if (card) card.remove();
    }

    const saved = localStorage.getItem("produkList");
    if (saved) {
        const list = JSON.parse(saved);
        list.forEach(item => {
            const card = buatcard(item.id, item.nama, item.ctg, item.price, item.desc);
            main.appendChild(card);
        });
    }
}

if (document.getElementById("add")) {
    const add = document.getElementById("add");
    const nama = document.getElementById("proname");
    const category = document.getElementById("procate");
    const price = document.getElementById("protext");
    const desc = document.getElementById("prodes");

    add.addEventListener("click", () => {
        const data = {
            id: Date.now(),            
            nama: nama.value.trim(),
            ctg: category.value.trim(),
            price: price.value.trim(),
            desc: desc.value.trim()
        };

        let list = JSON.parse(localStorage.getItem("produkList")) || [];

        list.push(data);

        localStorage.setItem("produkList", JSON.stringify(list));

        window.location.href = "product.html";
    });
}
