function Image(title, artist, date) {
  this.title = title;
  this.artist = artist;
  this.date = date;
}
 
const images = {
  list: [],
 
  contains(title) {
    return this.list.some(img => img.title === title);
  },
 
  add(title, artist, date) {
    if (!this.contains(title)) {
      const newImage = new Image(title, artist, date);
      this.list.push(newImage);
    }
  },
 
  show() {
    this.list.forEach(img => {
      console.log(`${img.title} - ${img.artist} - ${img.date}`);
    });
  },
 
  clear() {
    this.list = [];
  }
};
 
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
images.add('The Last Supper', 'Leonardo da Vinci', 1495);
images.add('The Starry Night', 'Vincent van Gogh', 1889);
images.add('Mona Lisa', 'Leonardo da Vinci', 1503);
 
images.show();
 
images.clear();
images.show();
