//Creo un constructor para poder crear objetos Image
function Image(title, artist, date) {
  this.title = title;
  this.artist = artist;
  this.date = date;
}
 
// Agregue un metodo al prototype para poder mostrar una sola imagen 
Image.prototype.show = function () {
  console.log(`${this.title} - ${this.artist} - ${this.date}`);
};
 
const images = {
  list: [], //Aquí es la lista que guarda todas las imagenes
 
  //Aquí verifica si ya existe una imagen con un título dado
  contains(title) {
    return this.list.some(img => img.title === title);
  },
 
  //Agrega una imagen si no existe 
  add(title, artist, date) {
    if (!this.contains(title)) {
      const newImage = new Image(title, artist, date);
      this.list.push(newImage);
    }
  },
 
  //Muestra todas las imagenes
  show() {
    this.list.forEach(img => img.show());
  },
 
  //Vacía la lista de imagenes
  clear() {
    this.list = [];
  }
};
 
//Este metodo es para editar una imagen existente (UPDATE O EDIT)
images.edit = function (title, artist, date) {
  const img = this.list.find(i => i.title === title);
  if (img) {
    img.artist = artist;
    img.date = date;
  }
};
 
//Este método elimina una imagen existente (DELETE)
images.delete = function (title) {
  const index = this.list.findIndex(i => i.title === title);
  if (index !== -1) {
    this.list.splice(index, 1);
  }
};
 
//Agregamos unas imagenes
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Last Supper', 'Leonardo da Vinci', 1495);
images.add('The Starry Night', 'Vincent van Gogh', 1889);
 
//Editamos unas imagenes
images.edit('Mona Lisa', 'Leonardo', 1504);
images.delete('The Last Supper');
 
//Mostramos las imagenes
images.show();
 
//Basicamente cree un objeto que maneja una colección de imagenes, con metodos para agregar, editar, eliminar, mostrar y vaciar la lista, tambien asegurando que no hayan duplicados