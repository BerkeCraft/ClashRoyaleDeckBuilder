const { buildDeck } = require("./services/deck-service/deckBuilder");
const { getAverageElixir } = require("./services/deck-service/deckBuilder")

const result = buildDeck("log");



console.log(result);