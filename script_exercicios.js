//Exercicio 1
let numero = 5;

for(let contador = 1; contador <=10; contador++){
    console.log(numero*contador);
}

//Exercicio 2
console.log("Exercício 2");
let numero2 = 19;

if (numero2 == 0){
    console.log("Zero é um número inválido.");
} else{
    for (let x = 1; x <= numero2; x++){
        if (x % 2 == 0){
            console.log(x);
        }
    }
}

//Exercicio 3
console.log("Exercício 3");

let numero3 = 20;
let soma = 0;

if (numero3 == 0){
    console.log("Zero é um número inválido.");
} else{
    for (let y = 1; y <= numero3; y++){
        soma += y;
    }
    console.log(soma);
}

//Exercicio 4
console.log("Exercício 4");
let numero4 = -5;
let resultado = 1;

if (numero4 < 0){
    console.log("Não existe fatorial de número negativo.")
} else if ((numero4 === 0) || (numero4 === 1)){
    console.log("Fatorial de", numero4, "é igual a 1");
    }  else if (numero4 > 1){
        for (let i = numero4; i > 1; i--){
            resultado *= i;
        }
        console.log("Fatorial de", numero4, "é igual a", resultado);
    }

//Exercício 5
console.log("Exercício 5");
let numero5 = 9;
let contPrimo = 0;

if (numero5 <= 1){
    console.log("O número informado não é um número primo");
} else if (numero5 > 1){
        for(let i = 0; i <= numero5 ; i++){
            if (numero5 % i === 0){
                contPrimo ++;
            }
        }
        if (contPrimo > 2){
            console.log("O número informado não é um número primo");
        } else if (contPrimo <= 2 && contPrimo > 1){
            console.log("O número Digitado é um número primo!");
        }
    }
