let fala = document.getElementById("fala");
let cargo = document.getElementById("cargo");
let pessoa = document.getElementById("pessoa");
let proximo = document.getElementById("proximo");
let voltar = document.getElementById("voltar");

let contador = 0;

let input = document.querySelectorAll("input");
input[contador].click();

// DEPOIMENTOS //
const depoimentos = [
  {
    fala: "Sou o depoimento 1. Clique aqui para editar seu texto <br> e compartilhar algo bom sobre você e seus serviços.",
    cargo: "Gerente de Operações",
    pessoa: "Samuel Costa",
  },
  {
    fala: "Sou o depoimento 2. Clique aqui para editar seu texto <br> e compartilhar algo bom sobre você e seus serviços.",
    cargo: "Gerente de Projeto",
    pessoa: "Diana Rios",
  },
  {
    fala: "Sou o depoimento 3. Clique aqui para editar seu texto <br> e compartilhar algo bom sobre você e seus serviços.",
    cargo: "Auxiliar Administrativo",
    pessoa: "Celso Rocha",
  },
];

function att(valor1, valor2, valor3) {
  fala.innerHTML = valor1;
  cargo.innerHTML = valor2;
  pessoa.innerHTML = valor3;
}

setInterval(() => {}, 10000);

proximo.addEventListener("click", () => {
  ++contador;
  if (contador == 3) {
    contador = 0;
  }
  att(
    depoimentos[contador].fala,
    depoimentos[contador].cargo,
    depoimentos[contador].pessoa
  );
  input[contador].click();
});

voltar.addEventListener("click", () => {
  --contador;
  if (contador == -1) {
    contador = 2;
  }

  att(
    depoimentos[contador].fala,
    depoimentos[contador].cargo,
    depoimentos[contador].pessoa
  );
  input[contador].click();
});

function mudarClick (){
  input = document.querySelectorAll("input");
  for (let i = 0; i < 3; i++) {
    if (input[i].checked) {
      contador = i
      att(
        depoimentos[contador].fala,
        depoimentos[contador].cargo,
        depoimentos[contador].pessoa
      );

      
    }
  }
};
