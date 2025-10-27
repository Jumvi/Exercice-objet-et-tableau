
  // Crée une fonction whoIsAdmin qui affiche les noms des utilisateurs qui sont admin qui prends en paramètre un tableau d'objet d'utilisateurs .
  // Chaque objet utilisateur a les propriétés suivantes :
  // - nom (string)
  // - age (number)
  // - estAdmin (boolean)
  // La fonction doit retourner un tableau contenant les noms des utilisateurs qui sont admin.
  
  function whoIsAdmin(users) {
  	if (!Array.isArray(users) || users.length === 0) return [];
  	return users.filter((u) => u && u.estAdmin).map((u) => u.nom);
  }
  
  module.exports = {
  	whoIsAdmin,
  };
  
  
  
  

 module.exports = {
    whoIsAdmin,
  };