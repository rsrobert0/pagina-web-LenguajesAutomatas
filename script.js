function buscarTema() {
    let texto = document.getElementById("buscador").value.toLowerCase();

    if (texto.includes("alfabeto") || texto.includes("cadena") || texto.includes("lenguaje")) {
        window.location.href = "unidad1.html";
    } 
    else if (texto.includes("regular") || texto.includes("expresion") || texto.includes("expresión")) {
        window.location.href = "unidad2.html";
    } 
    else if (texto.includes("automata") || texto.includes("autómata") || texto.includes("afd") || texto.includes("afnd")) {
        window.location.href = "unidad3.html";
    } 
    else if (texto.includes("lexico") || texto.includes("léxico") || texto.includes("token") || texto.includes("lexema")) {
        window.location.href = "unidad4.html";
    } 
    else if (texto.includes("sintactico") || texto.includes("sintáctico") || texto.includes("gramatica") || texto.includes("gramática")) {
        window.location.href = "unidad5.html";
    } 
    else if (texto.includes("turing") || texto.includes("maquina") || texto.includes("máquina")) {
        window.location.href = "unidad6.html";
    } 
    else if (texto.includes("biblioteca") || texto.includes("libro") || texto.includes("recurso")) {
        window.location.href = "biblioteca.html";
    }
}