//Creo un constructor para crear objetos tipo Image

function Image(title, artist, date) {
  this.title = title;
  this.artist = artist;
  this.date = date;
}

//Este es un objeto que gestiona una colección de imágenes 
const images = {
  list: [], //Y aquí es donde se almacenan las imagenes
 
  //Aquí se verifica si ya existe una imagen con ese título (Alguna imagen que tenga el mismo título que otra)
  contains(title) {
    return this.list.some(img => img.title === title);
  },
 
  //Aquí se agrega una nueva imagen pero solo se agrega si esa imagen no existe, si existe no se agrega
  add(title, artist, date) {
    if (!this.contains(title)) {
      const newImage = new Image(title, artist, date); //Se crea la instancia
      this.list.push(newImage); //Y se agrega al array
    }
  },
 
  //Muestra las imagenes en la consola
  show() {
    this.list.forEach(img => {
      console.log(`${img.title} - ${img.artist} - ${img.date}`);
    });
  },
 
  // Vacía completamente la lista
  clear() {
    this.list = [];
  }
};
 
//Agregamos las imagenes 
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Last Supper', 'Leonardo da Vinci', 1495);
images.add('The Starry Night', 'Vincent van Gogh', 1889);

//Y aquí se intenta agregar una imagen con el mismo nombre o en si una imagen repetida (Pero no se agrega ya que esta ya esta agregada)
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
 
//Mostramos las imagenes
images.show();
 
//Limpiamos la lista
images.clear();

//Mostramos las imagenes nuevamente (pero ya vacío)
images.show();

//Basicamente cree un objeto que gestiona la lista de imagenes. Uso un método contains para evitar datos duplicados, add para poder insertar imagenes nuevas en un constructor, se utiliza show para mostrarlas y clear para vaciar la lista.