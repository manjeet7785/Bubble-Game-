

function makebubble() {
  var clutter = '';

  for (var i = 1; i <= 31; i++) {
    var rn = Math.floor(Math.random() * 10)
    clutter += `<div class="bubble">${rn}</div>`
  }

  var parent = document.querySelector('#pbtm');
  parent.innerHTML = clutter
}
var hitrn = 0;
function getNewHit() {
  hitrn = Math.floor(Math.random() * 10)
  var hit = document.querySelector("#Hit")
  hit.textContent = hitrn
}

var timer = 6;
function runtime() {

  var Time = setInterval(function () {
    if (timer > 0) {
      timer--;
      var ChangeTimer = document.querySelector('#Timervalue')
      ChangeTimer.innerHTML = timer;
    }
    else {
      clearInterval(Time)
      document.querySelector('#pbtm').innerHTML = `
      
      <h1>Game Over <br>  ${score}</h1> `
    }
  }, 1000)
}

var score = 0;

function increaseScore() {
  score += 10;
  var Score = document.querySelector("#ScoreNum")
  Score.textContent = score;
}






var a = document.querySelector('#pbtm')

a.addEventListener('click', function (dets) {

  var clickednum = Number(dets.target.textContent);
  console.log(clickednum);


  if (clickednum === hitrn) {
    increaseScore()
    makebubble();
    getNewHit();

  }



})


makebubble();
getNewHit();
runtime();
