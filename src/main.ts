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

type Dipendente = {
  nome: string,
  cognome: string,
  annoNascita: number,
  sesso: "m" | "f",
  anniDiServizio: number[],
  readonly emailAziendale: string,
  contratto: "indeterminato" | "determinato" | "freelence"
}


// SNACK 3 + BONUS

type Developer = Dipendente & {
  livelloEsperienza: "Junior" | "Mid" | "Senior",
  linguaggi?: string[],
  certificazioni: string[]
}

type ProjectManager = Dipendente & {
  teamSize: null | number,
  budgetGestito?: number,
  stakeholderPrincipali: string[]
}

type Team = {
  nome: string,
  progettoAttuale: null | string,
  budget: number,
  membri: [ProjectManager, Developer, ...Developer[]]
}

//Test