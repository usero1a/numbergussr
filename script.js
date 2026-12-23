num = 101
dtitle = num - 1
choice = Math.floor(Math.random() * num)
btn = document.getElementById('btn')
y = document.getElementById('input')
z = document.getElementById('answer')
a = document.getElementById('nog')
b = document.getElementById('closest')
c = document.getElementById('restart')
d = document.getElementById('game-menu')
e = document.getElementById('settings')
f = document.getElementById('settings-menu')
g = document.getElementById('youhave')
h = document.getElementById('new-i')
j = document.getElementById('change-i')
k = document.getElementById('new-num')
l = document.getElementById('title')

thisurl = window.location.href

i = 10
console.log(choice)
testlist = []
b.innerHTML = testlist
g.innerHTML = "You have " + i + " guesses."
h.value = i
k.value = dtitle
l.innerHTML = "Guess the number 0 - " + dtitle

btn.addEventListener("click", function() {
  if (y.value == choice && i > 0) {
    z.innerHTML = "You win" 
    a.innerHTML = ''
    b.innerHTML = ''
    c.hidden = !c.hidden
    x.hidden = !x.hidden
    y.hidden = !y.hidden
  } else if (y.value > choice && i > 0) {
      z.innerHTML = y.value + " - Lower"
      i = i - 1
      a.innerHTML =  "Guesses left: " + i
      testlist.push(" " + y.value)
      b.innerHTML = "Your guesses: " + testlist
      console.log(i)
  } else if (y.value < choice && i > 0) {
    z.innerHTML = y.value + " - Higher"
    i = i - 1
    a.innerHTML = "Guesses left: " + i 
    console.log(i)
    testlist.push(" " + y.value)
    b.innerHTML = "Your guesses: " + testlist
    
  } else {
    z.innerHTML = "GAME OVER"
    a.innerHTML = "The number was: " + choice
    b.innerHTML = " "
    testlist = " "
    c.hidden = !c.hidden
    x.hidden = !x.hidden
    y.hidden = !y.hidden
  }
})

c.addEventListener("click", function() {
  window.location.href = thisurl
})

e.addEventListener("click", function() {
    d.hidden = !d.hidden
    f.hidden = !f.hidden
})

j.addEventListener('click', function() {
    i = h.value
    dtitle = Number(k.value)
    num = dtitle + 1
    choice = Math.floor(Math.random() * num)
    console.log(num, choice)
    d.hidden = !d.hidden
    f.hidden = !f.hidden
    l.innerHTML = "Guess the number 0 - " + dtitle
    g.innerHTML = "You have " + i + " guesses."
})

// Objectives 
//   - Fix k.value integer problem
//   

