// SNACK 1 + BONUS

let dato: unknown;

if (typeof dato === "string") {
  console.log(dato.toUpperCase())
} else if (typeof dato === "number") {
  console.log(dato * 2)
} else if (typeof dato === "boolean") {
  console.log(dato ? "SI" : "NO")
} else if (dato === null) {
  console.log("Il dato è vuoto")
} else if (Array.isArray(dato)) {
  console.log(dato.length)
} else if (dato instanceof Promise) {
  dato.then((message) => console.log(message))
} else {
  console.log("Tipo non supportato")
}


// SNACK 2 + BONUS

// Crea un type alias Dipendente che rappresenta un lavoratore con i seguenti dati:

// nome → stringa
// cognome → stringa
// annoNascita → numero
// sesso → Può essere solo "m" o "f".
// anniDiServizio (array di numeri, es. [2014, 2015, 2017, 2018])
// 🎯 BONUS
// Il type alias Dipendente, ha anche i seguenti dati:

// emailAziendale → Email assegnata al dipendente (non si può modificare)
// contratto → Specifica il tipo di contratto del dipendente, con valori limitati a “indeterminato”, “determinato” o “freelance”.

type Dipendente = {
  nome: string,
  cognome: string,
  annoNascita: number,
  sesso: "m" | "f",
  anniDiServizio: number[],
  readonly emailAziendale: string,
  contratto: "indeterminato" | "determinato" | "freelence"
}