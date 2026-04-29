// let nome = "banana";

// console.log(nome.length)
// nome.trim();

// if (nome.length <= 2){
//     alert("Digite um nome válido")
// }

// console.log(nome.toLowerCase().includes("c"));
// console.log(nome.replaceAll("a", "o"));

// console.log(Math.random());
// console.log(Math.random() * 11);

// function saudacao(nome){
//     alert (`Olá ${nome}`)
// }

// const mensagem = saudacao("Vinicius")

// console.log(mensagem);
// saudacao("Vinicius");
// saudacao("Ryan");

// function soma(n1, n2){
//     return n1
// }
// ##################################################################################################################

// function limparEFormatar(texto) {
//     const textoLimpo = texto.trim()
//     const textoMaiusculo = textoLimpo.toUpperCase()
//     return textoMaiusculo
// }

// console.log(limparEFormatar(" ola mundo "))
// console.log(limparEFormatar(" fiap "))


function substituirLetra (texto){
    const textoMinusculo = texto.toLowerCase()
    
    if (textoMinusculo.includes("a")){
        const textoSubstituido = textoMinusculo.replaceAll("a", "o")
        return textoSubstituido
    }

    return texto
}

console.log(substituirLetra("Banana"))
console.log(substituirLetra("ABACATE"))
console.log(substituirLetra("Pedro"))