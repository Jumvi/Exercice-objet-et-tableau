
  // Tu disposes d'un tableau nommé `eleves` dont chaque élément est un objet ayant la structure suivante :
  // {
  //   nom: string,      // Le nom de l'élève
  //   notes: number[]   // Un tableau de notes (nombres) obtenues par l'élève
  // }
  //
  // Écris une fonction `showStudentBulletin(eleves)` qui, pour chaque élève du tableau, retourne un bulletin scolaire contenant :
  // - Son nom
  // - Sa moyenne (calculée à partir de ses notes, arrondie à deux décimales)
  // - Un commentaire basé sur la moyenne obtenue :
  //     - Moyenne >= 16 : "Excellent"
  //     - Moyenne >= 14 : "Très Bien"
  //     - Moyenne >= 12 : "Bien"
  //     - Moyenne >= 10 : "Passable"
  //     - Moyenne < 10  : "À revoir"
  // Dans le cas où l'élève n'a pas de notes, la moyenne doit être considérée comme 0 et le commentaire "À revoir".
  
  function showStudentBulletin(eleves) {
  	if (!Array.isArray(eleves) || eleves.length === 0) return [];
  	return eleves.map((e) => {
  		const notes = Array.isArray(e.notes) ? e.notes : [];
  		if (notes.length === 0) {
  			return { nom: e.nom, moyenne: 0, commentaire: "À revoir" };
  		}
  		const sum = notes.reduce((s, n) => s + Number(n), 0);
  		let avg = sum / notes.length;
  		avg = Math.round(avg * 100) / 100;
  		if (avg < 0) avg = 0;
  		let commentaire = "À revoir";
  		if (avg >= 16) commentaire = "Excellent";
  		else if (avg >= 14) commentaire = "Très Bien";
  		else if (avg >= 12) commentaire = "Bien";
  		else if (avg >= 10) commentaire = "Passable";
  
  		return { nom: e.nom, moyenne: avg, commentaire };
  	});
  }
  
  module.exports = {
  	showStudentBulletin,
  };
  
  

 module.exports = {
    showStudentBulletin,
  };