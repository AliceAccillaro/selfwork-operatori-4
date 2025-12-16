let numGattiTotali = 44;
let numGattiInFila = 6;

let numFile = Math.floor(numGattiTotali / numGattiInFila);

console.log(numFile);

let numRimastiFuori = numGattiTotali % numGattiInFila;
console.log(numRimastiFuori);

let numGattiMancanti = numGattiInFila - numRimastiFuori;
console.log(numGattiMancanti);

console.log(`ci sono ${numFile} file di gatti e ne mancano ${numGattiMancanti} per una nuova fila con un avanzo di ${numRimastiFuori}`);


