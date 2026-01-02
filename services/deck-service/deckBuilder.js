const { getSynergy } = require("../synergy-service/synergy");
const cards = require("../card-service/cards.json");

const RANDOM_POOL_SIZE = 4;

function buildDeck(startCardId) {
    const deck = [];

    // 🔴 BAŞLANGIÇ KARTI VAR MI KONTROLÜ
    if (startCardId) {
        let found = false;

        for (const card of cards) {
            if (card.id === startCardId) {
                found = true;
                break;
            }
        }

        if (!found) {
            return {
                error: "Seçilen kart sistemde bulunamadı. Lütfen tekrar deneyin."
            };
        }

        deck.push(startCardId);
    }

    while (deck.length < 8) {
        const scoredCards = [];

        for (const card of cards) {
            if (deck.includes(card.id)) continue;


            if (card.type === "win_condition" && countWinConditions(deck) >= 1) {
                continue;
            }


            if (card.type === "building" && countBuildings(deck) >= 1) {
                continue;
            }

            let score = 0;


            for (const d of deck) {
                score += getSynergy(d, card.id);
                score += getSynergy(card.id, d);
            }


            if (!deckHasType(deck, "big_spell") && card.type === "big_spell") {
                score += 5;
            }

            if (!deckHasType(deck, "small_spell") && card.type === "small_spell") {
                score += 4;
            }

            if (!deckHasType(deck, "building") && card.type === "building") {
                score += 4;
            }

            // 🔹 Elixir dengesi
            score += getElixirScore(deck, card);

            scoredCards.push({ card, score });
        }

        if (scoredCards.length === 0) break;

        scoredCards.sort((a, b) => b.score - a.score);

        const poolSize = Math.min(RANDOM_POOL_SIZE, scoredCards.length);
        const randomIndex = Math.floor(Math.random() * poolSize);
        const chosenCard = scoredCards[randomIndex].card;

        deck.push(chosenCard.id);
    }

    return {
        deck,
        avgElixir: getAverageElixir(deck).toFixed(1)



    };
}


function countWinConditions(deck) {
    let count = 0;
    for (const id of deck) {
        const card = cards.find(c => c.id === id);
        if (card && card.type === "win_condition") {
            count++;
        }
    }
    return count;
}

function countBuildings(deck) {
    let count = 0;
    for (const id of deck) {
        const card = cards.find(c => c.id === id);
        if (card && card.type === "building") {
            count++;
        }
    }
    return count;
}

function deckHasType(deck, type) {
    for (const id of deck) {
        const card = cards.find(c => c.id === id);
        if (card && card.type === type) {
            return true;
        }
    }
    return false;
}

function getTotalElixir(deck) {
    let total = 0;
    for (const id of deck) {
        const card = cards.find(c => c.id === id);
        if (card) {
            total += card.elixir;
        }
    }
    return total;
}

function getAverageElixir(deck) {
    if (deck.length === 0) return 0;
    return getTotalElixir(deck) / deck.length;
}

function getElixirScore(deck, candidateCard) {
    const tempDeck = deck.slice();
    tempDeck.push(candidateCard.id);

    const avg = getAverageElixir(tempDeck);

    if (avg >= 2.8 && avg <= 4.0) return 5;
    if (avg > 4.0 && candidateCard.elixir >= 4) return -6;
    if (avg < 2.8 && candidateCard.elixir <= 2) return -6;

    return -2;
}

module.exports = { buildDeck };