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
    return `A améliorer`;
  }
  return "Excellent";
}

function commentaires(score) {
  if (score < 70) {
    return "Votre texte présente des éléments qui peuvent être perçus comme non inclusifs. Il est recommandé de revoir le contenu pour éviter toute discrimination ou stigmatisation.";
  }
  if (score < 90) {
    return "Votre texte est globalement inclusif, mais il pourrait être amélioré pour mieux refléter la diversité et l'inclusion. Considérez de reformuler certaines phrases ou d'ajouter des éléments plus inclusifs.";
  }
  return "Votre texte est très inclusif et reflète bien la diversité et l'inclusion.";
}

function commentairesPointsDeVigilance(problemes) {
  if (problemes > 0) {
    return "Formulations potentiellement excluantes détectées.";
  }
  return "Aucun problème d'inclusivité détecté.";
}

function commentairesSuggestion(suggestions) {
  if (suggestions > 0) {
    return "Recommandations pour rendre votre offre plus inclusive.";
  }
  return "Aucune suggestion d'amélioration détectée.";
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

  const radius = 70;

  const circumference = 2 * Math.PI * radius;

  const offset = circumference - (data.score / 100) * circumference;

  document.querySelector("#resultat").innerHTML = resultat.innerHTML = `
    
<div class="dashboard-top">
    <div class="stat-card">
    <div class="stat-value"> 
      <div class="score-ring">
        <svg width="140" height="140">
          <circle class="ring-bg" cx="70" cy="70" r="60"></circle>
          <circle id="progress-ring" class="ring-progress" cx="70" cy="70" r="60"
            style="
            stroke-dasharray:${circumference};
            stroke-dashoffset:${offset};
            stroke:${couleurScore(data.score)};
          "></circle>
        </svg>
      <div class="score-text">
        <span class="score-value">   
              ${data.score}
        </span>
        <span class="denominateur">/100</span>  
      </div>
      </div>
      <span class="stat-label">
          <h4>Score d'inclusivité</h4>
          <span style="color:${couleurScore(data.score)}">${appreciation(data.score)}</span>
          <p class="stat-description">${commentaires(data.score)}</p>
      </span> 
      </div>
    </div>

    <div class="stat-card">
      <div class="title-points-de-vigilance">    
        <svg class="bg-svg-warning" width="30" height="30" viewBox="0 0 24 24"  fill="red" aria-hidden="true">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
        </svg>
        <span class="stat-label">
          <span class="nb-points-de-vigilance">            
              ${data.problemes.length}
          </span>
          <h4>points de vigilance</h4>
        </span>
      </div>  
        <p>${commentairesPointsDeVigilance(data.problemes.length)}</p>
      <div class="btn-pointDeVigilance">Voir les détails</div>  
    </div>

    <div class="stat-card">
      <div class="title-suggestion"> 
        <svg class="bg-svg-ampoule xmlns="http://w3.org" width="30" height="30" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true"
        ><path d="M9 18h6" /><path d="M10 22h4" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
        <span class="stat-label">
        <span class="nb-suggestion-value">
            ${data.suggestions.length}
        </span> 
          <h4>suggestions d'amélioration</h4>
        </span> 
      </div>
        <p>${commentairesSuggestion(data.problemes.length)}</p>
      <div class="btn-suggestAmelioration">Voir les détails</div>   
    </div>
           
    </div>

</div>
<div class="dashboard-down">
    <div class="result-card">
        <div class="result-card-title">
        <h3>⚠️ Formulation à revoire</h3>
        <span class="badge-warning">${data.problemes.length} détectés</span>
        </div>
        ${
          data.criteres.length
            ? `  
        <ol>
          ${data.criteres.map((critere) => `<li>${critere}</li>`).join("")}
        </ol>
        <div>
        
        </div>
     `
            : `<p>✅ Aucun critère problématique détecté</p>`
        }
    
</div>   
<div class="result-card">
   <div class="result-card-title">     
    <h3>💡Suggestions d'amélioration</h3>
    <span class="badge-suggestion">${data.suggestions.length} détectés</span>
    </div>
        <ol>
        ${data.suggestions.map((suggestion) => `<li>${suggestion}</li>`).join("")}
        </ol>
    </div>
    </div>

</div>

    
   

`;
}

// Nous recherchons un développeur disponible immédiatement pour rejoindre notre jeune équipe dynamique.
// Le candidat doit être capable de travailler sous pression et de respecter des délais serrés.
