const quizData = [
  {
    question: "Koji asistent je pretučen dok je džogirao?",
    a: "Rajko Golić",
    b: "Nemanja Vagić",
    c: "Nikola Todorović",
    d: "Branko Protić",
    correct: "a"
  },
  {
    question: "Zašto je Đorđe Velimirović napustio žurku u Novom Pazaru?",
    a: "Loša hrana",
    b: "Išlo mu se u WC",
    c: "Puštali Jalu i Bubu",
    d: "Zvao ga je Rajko na telefon",
    correct: "c"
  },
  {
    question: "Koja vrsta filmova se snimala u prostorijama fakulteta u Jagićevoj?",
    a: "Akcioni",
    b: "Porno",
    c: "Komedija",
    d: "Drama",
    correct: "b"
  },
  {
    question: "Ko je od ponuđenih osoba prvi diplomirao?",
    a: "Marko Mihajlović",
    b: "Božidar Rakić",
    c: "Marijana Bandukić",
    d: "Nikola Milovanović Mikula",
    correct: "d"
  },
  {
    question: "Koju reč često koristi Dušan Mitić, profesor animacija? ",
    a: "Animator",
    b: "Priča",
    c: "Super",
    d: "Lako",
    correct: "b"
  },
  {
    question: "Profesor Ratkaj je izjavio da se oblači svaki dan isto i da iči na jednog superheroja. Koji superheroj je u pitanju?",
    a: "Supermen",
    b: "Betmen",
    c: "Derdevil",
    d: "Fantom",
    correct: "b"
  },
  {
    question: "Odakle je Marko Mihajlović, plavi dečko, krupniji, koji je pohađao samo 1. godinu i nije reč progovorio ni sa kime?",
    a: "Negotin",
    b: "Srpska Crnja",
    c: "Bajina Bašta",
    d: "Trgovište",
    correct: "c"
  },
  {
    question: "Oko čega su se pokačili Mateja Dalja i Đorđe Velimirović?",
    a: "Oko udžbenika za primorski turizam",
    b: "Oko muzike Mileta Kitića",
    c: "Oko Kosova",
    d: "Oko koleginice sa faksa",
    correct: "b"
  },
  {
    question: "Koji profesor/ka je hteo da napravi luna park najveći u Evropi?",
    a: "Dobrica Jovičić",
    b: "Sanja Pavlović",
    c: "Bogdan Lukić",
    d: "Marina Vesić",
    correct: "c"
  },
  {
    question: "Čiju sliku je na profilnu aplikacije TEAMS stavio Šuša pa ga je isprozivao profesor?",
    a: "Benito M*solini",
    b: "Jelena Karleuša",
    c: "Mia Kalifa",
    d: "Milutin Jeličić Jutka",
    correct: "d"
  },
  {
    question: "Šta je Božidar Rakić izjavio kada je video naš whatsapp status sa fejk pištoljem, prosutim šećerom i viskijem na stolu?",
    a: "Privešće vas",
    b: "Uhapsiće vas",
    c: "Legitimisaće vas",
    d: "Prijaviće vas",
    correct: "c"
  },
  {
    question: "Ko je kao klinac učestvovao u poznatoj reklami za sladoled Šašavko?",
    a: "Milan Obradović",
    b: "Srđan Ljiljak",
    c: "Marko Joksimović",
    d: "Filip Vasić",
    correct: "b"
  },
  {
    question: "Ko je ĆELAVI NEINFORMISANI?",
    a: "Asistent iz animacija",
    b: "Ivan Novaković",
    c: "Amar Agović",
    d: "Vladimir Malinić",
    correct: "a"
  },
  {
    question: "Na terenskoj u Mionici se stalno pojavljuje jedna persona. Ko je ta persona?",
    a: "Matora prostitutka",
    b: "Lutalica sa lopaticama",
    c: "Šumar",
    d: "Ugledna pevačica",
    correct: "b"
  },
  {
    question: "Ko je uleteo samo u gaćama u sobu na terenskoj i pred vidno iznerviranim ukućanima izveo ples i odlomio deo plafona?",
    a: "Ilija Čolović",
    b: "Nikola Milenović",
    c: "Mateja Dalja",
    d: "Ilija Lazić",
    correct: "d"
  },
  {
    question: "Svadba kog profesora se može pogledati na Jutjubu?",
    a: "Mikica Sibinović",
    b: "Miroljub Milinčić",
    c: "Marko Joksimović",
    d: "Predrag Đurović",
    correct: "a"
  },
  {
    question: "Oko čega su se prepirale Anđela Ašanin i Marija Belij?",
    a: "Oko toga da li je pravilno srpski ili srbski",
    b: "Oko toga da li su Srbi najstariji narod",
    c: "Oko ocene na ispitu",
    d: "Oko toga da li je car Dušan Srbin",
    correct: "a"
  },
  {
    question: "Jedna od većih svađa na smeru je nastala zbog?",
    a: "Promene termina ispita iz engleskog",
    b: "Visoke cifre za terensku",
    c: "Promenjene šifre na mejlu",
    d: "Rasne netrepeljivosti",
    correct: "c"
  },
  {
    question: "U zgradi fakulteta u Zemunu je postojala jedna učionica u kojoj se nalazilo šta?",
    a: "Bračni krevet",
    b: "Ostava sa alkoholom",
    c: "Pikado",
    d: "Sto za stoni tenis",
    correct: "d"
  },
  {
    question: "Koja poruka je poslata sa Amarovog telefona, dok je on spavao mrtav pijan, Đoletu koji se vraćao u sobu?",
    a: "Kupi hleb.",
    b: "Glup si.",
    c: "Zovi kurve.",
    d: "Ponesi pivo.",
    correct: "c"
  }
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll("input[name='answer']");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;
let correctAnswers = [];

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
  let answer = undefined;
  answerEls.forEach(answerEl => {
    if(answerEl.checked) answer = answerEl.id;
  });
  return answer;
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if(!answer) return; // Ako nije ništa selektovano, ne radi ništa

  const currentData = quizData[currentQuiz];
  if(answer === currentData.correct) {
    score++;
    correctAnswers.push({
      question: currentData.question,
      answer: currentData[answer]
    });
  }

  currentQuiz++;
  if(currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    showResults();
  }
});

function showResults() {
  let message = "";
  if(score <= 5) message = "Sinovac ovo ti je sranje";
  else if(score <= 10) message = "Jedva kolega";
  else if(score <= 15) message = "Neočekivano visok rezultat od vas";
  else message = "Pa vi ste pravi turizmolog";

  let resultHTML = `<h2>${message}</h2>`;
  resultHTML += `<p>Tačno odgovorenih pitanja: ${score} od ${quizData.length}</p>`;
  resultHTML += "<h3>Lista tačnih odgovora:</h3><ul>";
  correctAnswers.forEach(item => {
    resultHTML += `<li>${item.question} - <b>${item.answer}</b></li>`;
  });
  resultHTML += "</ul>";

  quiz.innerHTML = resultHTML;
}