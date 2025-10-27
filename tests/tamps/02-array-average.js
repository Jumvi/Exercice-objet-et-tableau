
  // Crée un tableau `notes` contenant 5 nombres
  // Écrire une fonction averageNote avec `notes` comme parametre qui effectue les opérations suivantes :
  // - Calcule la moyenne des notes
  // - retourne un message "Réussi" si la moyenne est >= 10, sinon "Échoué"
  
  function averageNote(notes) {
  	if (!Array.isArray(notes) || notes.length === 0) return "Échoué";
  	const sum = notes.reduce((s, n) => s + Number(n), 0);
  	const avg = sum / notes.length;
  	return avg >= 10 ? "Réussi" : "Échoué";
  }
  
  module.exports = {
  	averageNote,
  };
  
  
  
  
  

 module.exports = {
    averageNote,
  };