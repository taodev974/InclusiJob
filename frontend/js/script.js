const btn = document.querySelector("#btn");

btn.addEventListener("click", analyser);

function couleurScore(score) {
  if (score < 70) {
    return "#ef1717";
  }
  if (score < 90) {
    return "#ffae00";
  }
  return "#04b876";
}

function appreciation(score) {
  if (score < 70) {
    return "Peu inclusif";
  }
  if (score < 90) {
    return "A améliorer";
  }
  return "Excellent";
}

async function analyser() {
  const texte = document.querySelector("#offre").value.toLowerCase();

  const response = await fetch("http://127.0.0.1:8000/analyse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ texte }),
  });

  const data = await response.json();
  console.log(data);

  document.querySelector("#resultat").innerHTML = resultat.innerHTML = `
    
<div class="dashboard">
    <div class="stat-card">
      <span class="stat-value">
        <span class="score-value style="color:${couleurScore(data.score)}">   
         ${data.score}/100
        </span>
      </span>
      <span class="stat-label">
          Score
      </span>
    </div>
    <div class="stat-card">
      <span class="stat-value">
        <span class="risque-value">    
          ${data.problemes.length}
        </span>
      </span>
        <span class="stat-label">
            Risques détectés
      </span>
    </div>
    <div class="stat-card">
    <span class="stat-value">   
      <span class="suggestion-value">
            ${data.suggestions.length}
        </span>
      </span>
      <span class="stat-label">
            Suggestions
      </span>
    </div>
</div>

<div class="result-grid">
    <div class="result-card">
        <h3>⚠️ Critères détectés</h3>


${
  data.criteres.length
    ? `  
        <ol>
          ${data.criteres.map((critere) => `<li>${critere}</li>`).join("")}
        </ol>
     `
    : `<p>✅ Aucun critère problématique détecté</p>`
}
    </div>


    <div class="result-card">
        <h3>💡 Suggestions</h3>
        <ol>
        ${data.suggestions.map((suggestion) => `<li>${suggestion}</li>`).join("")}
        </ol>
    </div>
   
</div>

`;
}

// Nous recherchons un développeur disponible immédiatement pour rejoindre notre jeune équipe dynamique.
// Le candidat doit être capable de travailler sous pression et de respecter des délais serrés.
