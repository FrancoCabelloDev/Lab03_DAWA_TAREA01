//ACTIVIDIDAD 1

//const fs = require('fs');
//const readable = fs.createReadStream('datos.txt', { encoding: 'utf8' });
//readable.on('data', chunk => console.log('Fragmento recibido:', chunk));
//readable.on('end', () => console.log('Lectura completa'));
//readable.on('error', err => console.error('Error:', err));

//ACTIVIDAD 2

//const writable = fs.createWriteStream('salida.txt');
//writable.write('Este es un mensaje de prueba.\n');
//writable.end('Fin del mensaje.');
//writable.on('finish', () => console.log('Escritura completada.'));

//ACTIVIDAD 3

//const zlib = require('zlib');

//const readStream = fs.createReadStream('entrada.txt');
//const writeStream = fs.createWriteStream('entrada.txt.gz');
//const gzip = zlib.createGzip();

//readStream.pipe(gzip).pipe(writeStream);

//ACTIVIDAD 4

//readable.on('data', chunk => {
  //if (!writable.write(chunk)) {
    //readable.pause();
  //}
//});

//writable.on('drain', () => readable.resume());

//TAREA 1

const { Transform } = require('stream');
const fs = require('fs');

const transformStream = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

const readStream = fs.createReadStream('texto.txt');
const writeStream = fs.createWriteStream('texto_mayusculas.txt');

readStream.pipe(transformStream).pipe(writeStream);
