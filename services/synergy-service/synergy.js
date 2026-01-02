const cards = require("../card-service/cards.json");

/*
|--------------------------------------------------------------------------
| 1️⃣ KATEGORİ BAZLI VARSAYILAN SİNERJİ TABLOSU
|--------------------------------------------------------------------------
| Bu tablo tüm kartlar için otomatik çalışır
*/

const categorySynergy = {
    win_condition: {
        support: 6,
        cycle: 7,
        building: 4,
        big_spell: 5,
        small_spell: 4
    },
    support: {
        building: 5,
        small_spell: 4,
        cycle: 3
    },
    cycle: {
        cycle: 3
    },
    building: {
        big_spell: 3
    }
};


const specialSynergy = {
    hog_rider: {
        ice_spirit: 9,
        cannon: 8,
        musketeer: 8
    },
    golem: {
        night_witch: 10,
        baby_dragon: 8
    },
    graveyard: {
        poison: 10
    },
    miner: {
        poison: 9,
        bats: 7
    },
    royal_giant: {
        hunter: 7,
        fisherman: 5
    },

    goblin_drill: {
        poison: 9,
        snowball: 7,
    },
    lava_hound: {
        balloon: 9,
        bats: 7,
    },
    balloon: {
        lumberajack: 6,
        bowler: 4,
    },
};


function getSynergy(cardAId, cardBId) {
    if (!cardAId || !cardBId) return 0;
    if (cardAId === cardBId) return 0;

    const cardA = cards.find(c => c.id === cardAId);
    const cardB = cards.find(c => c.id === cardBId);

    if (!cardA || !cardB) return 0;


    if (
        specialSynergy[cardAId] &&
        typeof specialSynergy[cardAId][cardBId] === "number"
    ) {
        return specialSynergy[cardAId][cardBId];
    }

    if (
        specialSynergy[cardBId] &&
        typeof specialSynergy[cardBId][cardAId] === "number"
    ) {
        return specialSynergy[cardBId][cardAId];
    }

    if (
        categorySynergy[cardA.type] &&
        typeof categorySynergy[cardA.type][cardB.type] === "number"
    ) {
        return categorySynergy[cardA.type][cardB.type];
    }

    return 0;
}

module.exports = { getSynergy };