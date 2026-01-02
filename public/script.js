let selectedCard = null;


fetch("/services/card-service/cards.json")
    .then(res => res.json())
    .then(cards => {
        const grid = document.getElementById("card-grid");

        cards.forEach(card => {
            const div = document.createElement("div");
            div.className = "card";

            const img = document.createElement("img");
            img.src = `images/cards/${card.id}.png`;
            img.alt = card.name;

            img.onerror = function() {
                this.onerror = null;
                this.src = "images/cards/placeholder.png";
            };

            // Kart seçimi
            div.addEventListener("click", () => {

                // Eğer zaten seçiliyse → kaldır
                if (div.classList.contains("selected")) {
                    div.classList.remove("selected");
                    selectedCard = null;
                    return;
                }

                // Değilse → diğerlerini temizle, bunu seç
                document.querySelectorAll(".card")
                    .forEach(c => c.classList.remove("selected"));

                div.classList.add("selected");
                selectedCard = card.id;
            });



            div.appendChild(img);
            grid.appendChild(div);
        });
    })
    .catch(err => {
        console.error("Kartlar yüklenemedi:", err);
    });


document.getElementById("build-btn").addEventListener("click", () => {

            if (!selectedCard) {
                alert("Lütfen önce bir kart seçin!");
                return;
            }

            fetch("http://localhost:3000/build-deck", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ startCard: selectedCard })
                })
                .then(res => res.json())
                .then(data => {

                        const deckHtml = `
            <div class="suggested-deck">
                ${data.deck.map(cardId => `
                    <div class="suggested-deck-card">
                        <img 
                            src="images/cards/${cardId}.png"
                            alt="${cardId}"
                            title="${cardId
                                .replaceAll('_', ' ')
                                 .replace(/\b\w/g, c => c.toUpperCase())}"

                            onerror="this.onerror=null; this.src='images/cards/placeholder.png';"
                        >
                            <p class="card-name">
        ${cardId
            .replaceAll('_', ' ')
            .replace(/\b\w/g, c => c.toUpperCase())
        }
    </p>
                    </div>
                `).join("")}
            </div>
        `;

            document.getElementById("result").innerHTML = `
                <h3>Önerilen Deste</h3>

                <div class="deck-grid">
                    ${deckHtml}
                </div>
                
                    <div class="AvgElixirBox">
                 <p class="AvgElixirText" ><strong>Ortalama İksir:</strong> ${Number(data.avgElixir).toFixed(1)}</p>
                  <img src="images/cards/elixir.png" >
                </div>
               

            `;
        })
        .catch(err => {
            console.error(err);
            alert("Deste oluşturulurken bir hata oluştu!");
        });
});