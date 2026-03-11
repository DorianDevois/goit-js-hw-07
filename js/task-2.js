/* Завдання 1.
 * Напиши скрипт для створення галереї зображень на основі масиву даних.
 */

const images = [
  {
    url: 'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?dpr=2&h=750&w=1260',
    alt: 'White and Black Long Fur Cat',
  },
  {
    url: 'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?dpr=2&h=750&w=1260',
    alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
  },
  {
    url: 'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?dpr=2&h=750&w=1260',
    alt: 'Group of Horses Running',
  },
  {
    url: 'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    alt: 'Alpine Spring Meadows',
  },
  {
    url: 'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    alt: 'Nature Landscape',
  },
  {
    url: 'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    alt: 'Lighthouse Coast Sea',
  },
];

const createGalleryItemMarkup = ({ url, alt }) => `<li><img src="${url}" alt="${alt}"></li>`;

const gallery = document.querySelector('.gallery');
const galleryItemsMarkup = images.map(createGalleryItemMarkup).join('');

gallery.insertAdjacentHTML('beforeend', galleryItemsMarkup);

// ============================================
// Alternative solution (overengineering) =====
// ============================================
// const createGalleryItemMarkup = ({ url, alt }) => `
//         <li>
//           <img src="${url}" alt="${alt}">
//         </li>
//       `;

// const createGalleryMarkup = (images, callback) => images.map(callback).join('');

// const gallery = document.querySelector('.gallery');
// const galleryItemsMarkup = createGalleryMarkup(images, createGalleryItemMarkup);

// gallery.insertAdjacentHTML('beforeend', galleryItemsMarkup);

// ============================================
// Alternative solution 2 =====================
// ============================================
// const createGalleryElement = ({ url, alt }) => {
//   const item = document.createElement('li');
//   const image = document.createElement('img');

//   image.src = url;
//   image.alt = alt;

//   item.append(image);

//   return item;
// };

// const createGalleryElementList = (images, callback) => images.map(callback);

// const gallery = document.querySelector('.gallery');
// const galleryItems = createGalleryElementList(images, createGalleryElement);

// gallery.append(...galleryItems);
