JavaScript 
const citacoes = [ 
  "A imaginação é mais importante que o conhecimento. - Albert Einstein", 
  "A vida é o que acontece enquanto você está ocupado fazendo outros planos. - John Lennon", 
  "O sucesso é ir de fracasso em fracasso sem perder o entusiasmo. - Winston Churchill" 
  "A vida é 10% o que acontece a você e 90% como você reage a isso. - Charles R. Swindoll",
  "Seja a mudança que você deseja ver no mundo. - Mahatma Gandhi",
  "O sucesso é a soma de pequenos esforços repetidos dia após dia. - Robert Collier"

]; 
 
const citacaoEl = document.getElementById("citacao"); 
const botaoEl = document.getElementById("novaCitacaoBtn"); 
 
botaoEl.addEventListener("click", () => { 
  const randomIndex = Math.floor(Math.random() * citacoes.length); 
  citacaoEl.textContent = citacoes[randomIndex]; 
}); 
