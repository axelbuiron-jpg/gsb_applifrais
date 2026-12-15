const ORDRE_STATUTS = {
    CR: 0,
    CL: 1,
    VA: 2,
    MP: 3,
    RB: 4,
};

function peutPasserDe(etatActuel, nouvelEtat) {
    return ORDRE_STATUTS[nouvelEtat] === ORDRE_STATUTS[etatActuel] + 1;
}

module.exports = { ORDRE_STATUTS, peutPasserDe };
