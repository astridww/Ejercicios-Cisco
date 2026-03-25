//Objetos de prueba que estaban en cisco
let a={x:[1,2,3,4,5], y:0, z: {m:'test', n:false}};
let b={x:[1,2,3,4,5], y:0, z: {m:'test', n:false}};
let c={x:[1,2,3,4,5,6], y:0, z: {m:'test', n:false}};
let d={x:[1,2,3,4], y:0, z: {m:'test', n:false}};
let e={x:[1,2,3,4,5], y:0, z: {m:'test', n:true}};
let f={x:[1,2,3,4,5], y:-1, z: {m:'test', n:false}};

//Comprobaciones de ejemplo
console.log(deepComp(a,b)); // -> true
console.log(deepComp(a,c)); // -> false
console.log(deepComp(a,d)); // -> false
console.log(deepComp(a,e)); // -> false
console.log(deepComp(a,f)); // -> false

//Cree una función de comparación de dos objetos de manera profunda
function deepComp(obj1, obj2) {
    // Caso 1: Si ambos objetos son exactamente el mismo objeto en memoria
  if (obj1 === obj2) return true;
 
  // Caso 2: Si alguno no es objeto o es null, no pueden ser iguales
  if (typeof obj1 !== "object" || typeof obj2 !== "object" || obj1 === null || obj2 === null) {
    return false;
  }
 
   // Obtenemos todas las claves (propiedades) de cada objeto
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
 
  // Caso 3: Si tienen distinto número de claves, son diferentes
  if (keys1.length !== keys2.length) return false;
 
  // Iteramos sobre todas las claves del primer objeto
  for (let key of keys1) {

    // Si obj2 no tiene esta clave, no son iguales
    if (!keys2.includes(key)) return false;
 
     // Comparamos los valores correspondientes recursivamente
    // Si algún valor difiere, devolvemos false inmediatamente
    if (!deepComp(obj1[key], obj2[key])) return false;
  }
 
  //Cuando lleguemos aquí o si llegamos aquí, cuando todas las claves y valores coinciden, devolvemos true
  return true;
}