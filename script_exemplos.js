let x = 4;
let y = 7;
let soma = 0;
let subtracao = 0;
let multiplicacao = 0;
let divisao = 0;
let modulo = 0;
let contador = 9;

soma = x + y;
subtracao = x - y;
multiplicacao = x * y;
divisao = x / y;
modulo = y % x;

console.log("O valor da soma é:", soma);
console.log("O valor da subtração é:", subtracao);
console.log("O valor da multiplicação é:", multiplicacao);
console.log("O valor da divisão é:", divisao);
console.log("O valor do modulo é:", modulo);

contador += y;

console.log("Valor da variavel contadora é:", contador);

contador ++;

console.log("Valor da variavel contadora é:", contador);

let verdade = true;
let falso = false;

console.log(falso && falso);

if ((x % 2 == 0) || (y % 2 ==0)){
    console.log("Par");
} else {
    console.log("Impar");
}

console.log(verdade||falso);

if (!((x % 2 == 0) && (x % 2 == 0))){
    console.log("Par");
} else {
    console.log("Impar");
}

x = 6;
y = 6;

if (x === y){
    console.log(x + y);
} else {
    console.log("Erro");
}

if (x === y){
    console.log(x + y);
    console.log(x + y);
} else 
    console.log("Erro");

if (x === y){
    console.log(x + y);
}

x = 5;

if ((x >= 1) && (x <= 10)){
    if (x > 5){
        if (x > 7){
            if (x > 9){
                console.log("o valor de x é 10");
            } else if (x == 8){
                console.log("o valor de x é 8");
            } else {
                console.log("o valor de x é 9");
            }
        } else if (x == 7){
            console.log("o valor de x é 7");
        } else {
            console.log("o valor de x é 6");
        }
    } else if (x <= 5){
        if (x == 5){
            console.log("o valor de x é 5");
        } else if (x < 3){
            if (x == 3){
                console.log("o valor de x é 3");
            } else {
                if (x == 2)
                    console.log("o valor de x é 2");
                else{
                    console.log("o valor de x é 1");
                }
            }
        } else{
            console.log("o valor de x é 4");
        }
    }
} else {
    console.log("Valor inválido");
}

let vet = [1, 0, 2, 4, 8];
console.log(vet[2]);
soma = 0;


for (let cont = 0; cont <= 4; cont++){
    console.log(vet[cont]);
    soma += vet[cont];
    console.log(soma);
    for(let cont2 = 0; cont2 <=10; cont2++){
        
        console.log(cont2);
    }
}

console.log("While");
contador = 0;
while (contador <= 10){
    console.log(contador);
    contador ++;
}

console.log("Do.. while")
contador = 0;
do {
    console.log(contador);
    contador++;
} while (contador <= 10)

let somatorio = 0;

const somar = function(a, b){
    somatorio = a + b;
    return;
};

const subt = (a, b) =>{
    return a - b;
};

console.log(somatorio);

console.log(somar(2, 8));

console.log(somar(10, 5));

console.log(subt(11, 8));


let array = [1, 2, 3, 4, 5];

let dobro = array.map(num => num * 2);

console.log(dobro);

let par = array.filter(num => num % 2 === 0);

console.log(par);

let som = array.reduce((acomulador, valorAtual) => {
    return acomulador + valorAtual;
}, 0);

console.log(som);

const aluno = {
    nome: "Lu",
    idade: "23",
    curso: "ADS",
    estaAtivo: true
};

console.log(aluno.nome);

const busca = "curso";
console.log(aluno[busca]);

const jogo = {
    nome: "GTA VI",
    ano: 2026
};

jogo.ano = 2027;

jogo.console = "Todos, menos o Nintendo Switch";

console.log(jogo);

