function convert() {
  const input = document.getElementById("nfaInput").value.trim();
  const lines = input.split("\n");

  let nfa = {};
  let alphabet = new Set();

  // Parse input
  lines.forEach(line => {
    let [left, right] = line.split("=");
    let [state, symbol] = left.split(",");
    let nextStates = right.split(" ");

    if (!nfa[state]) nfa[state] = {};
    nfa[state][symbol] = nextStates;

    alphabet.add(symbol);
  });

  alphabet = [...alphabet];

  let start = Object.keys(nfa)[0];
  let dfaStates = [];
  let dfaTransitions = {};
  let queue = [[start]];
  let visited = new Set();

  while (queue.length > 0) {
    let current = queue.shift().sort();
    let name = current.join("");

    if (visited.has(name)) continue;
    visited.add(name);
    dfaStates.push(name);
    dfaTransitions[name] = {};

    alphabet.forEach(symbol => {
      let nextSet = new Set();

      current.forEach(state => {
        if (nfa[state] && nfa[state][symbol]) {
          nfa[state][symbol].forEach(s => nextSet.add(s));
        }
      });

      let nextArray = [...nextSet].sort();
      let nextName = nextArray.join("");

      if (nextName) {
        dfaTransitions[name][symbol] = nextName;
        queue.push(nextArray);
      }
    });
  }

  display(dfaStates, dfaTransitions);
}

function display(states, transitions) {
  document.getElementById("states").innerHTML =
    states.map(s => `<div>${s}</div>`).join("");

  let output = "";

  for (let state in transitions) {
    for (let sym in transitions[state]) {
      output += `<div>${state} --${sym}--> ${transitions[state][sym]}</div>`;
    }
  }

  document.getElementById("transitions").innerHTML = output;
}