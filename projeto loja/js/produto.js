
/*<script�type="text/javascript"�src="js/hello.js"></script>*/


var inputTamanho = document.querySelector('[name=tamanho]')
var outputTamanho = document.querySelector('[name=valortamanho]')
function mostraTamanho(){
outputTamanho.value = inputTamanho.value
}
inputTamanho.oninput = mostraTamanho






var empresa= "Caelum";
//�substitui�a�parte�"lum"�por�"tano"
empresa.replace("lum","tano");
console.log(empresa);//�imprime�Caelum,�não�mudou!
empresa = empresa.replace ("lum","tano");
console.log(empresa);//�imprime�Caetano,�mudou!

var textoInteiro = "10";
var inteiro = parseInt(textoInteiro);
var textoFloat = "10.22";
var float = parseFloat(textoFloat);

