// escribe tu función acá
function transcribir(str) {
  let resultado = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "G") resultado += "C";
    else if (str[i] === "C") resultado += "G";
    else if (str[i] === "T") resultado += "A";
    else if (str[i] === "A") resultado += "U";
  }
  return resultado;
}
// código de prueba
console.log(transcribir("ACGT")) // "UGCA"
console.log(transcribir("ACGTGGTCTTAA")) // "UGCACCAGAAUU"