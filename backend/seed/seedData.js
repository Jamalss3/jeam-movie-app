require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Movie = require('../models/Movie');
const Category = require('../models/Category');
const Admin = require('../models/Admin');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/jeam-movie-app';

const movies = [
  {
    title: 'The Dark Knight',
    description:
      'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    genres: ['Action', 'Crime', 'Drama'],
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/hqkIcbrOHL86UncnHIsHVcVmzue.jpg',
    rating: 9.0,
    releaseDate: new Date('2008-07-18'),
    duration: 152,
    director: 'Christopher Nolan',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: true,
    trending: true,
    cast: [
      { name: 'Christian Bale', character: 'Bruce Wayne / Batman' },
      { name: 'Heath Ledger', character: 'The Joker' },
      { name: 'Aaron Eckhart', character: 'Harvey Dent' },
    ],
  },
  {
    title: 'Inception',
    description:
      'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    poster: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    rating: 8.8,
    releaseDate: new Date('2010-07-16'),
    duration: 148,
    director: 'Christopher Nolan',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: true,
    trending: true,
    cast: [
      { name: 'Leonardo DiCaprio', character: 'Cobb' },
      { name: 'Joseph Gordon-Levitt', character: 'Arthur' },
      { name: 'Elliot Page', character: 'Ariadne' },
    ],
  },
  {
    title: 'Interstellar',
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    rating: 8.6,
    releaseDate: new Date('2014-11-07'),
    duration: 169,
    director: 'Christopher Nolan',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: false,
    trending: true,
    cast: [
      { name: 'Matthew McConaughey', character: 'Cooper' },
      { name: 'Anne Hathaway', character: 'Brand' },
      { name: 'Jessica Chastain', character: 'Murph' },
    ],
  },
  {
    title: 'Breaking Bad',
    description:
      'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family\'s future.',
    genres: ['Crime', 'Drama', 'Thriller'],
    poster: 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    rating: 9.5,
    releaseDate: new Date('2008-01-20'),
    duration: 47,
    director: 'Vince Gilligan',
    language: 'English',
    country: 'USA',
    type: 'series',
    seasons: 5,
    episodes: 62,
    featured: true,
    trending: false,
    cast: [
      { name: 'Bryan Cranston', character: 'Walter White' },
      { name: 'Aaron Paul', character: 'Jesse Pinkman' },
      { name: 'Anna Gunn', character: 'Skyler White' },
    ],
  },
  {
    title: 'The Shawshank Redemption',
    description:
      'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    genres: ['Drama'],
    poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/kXfqcdQKsToO0OUXHcrrNCHDBXO.jpg',
    rating: 9.3,
    releaseDate: new Date('1994-09-23'),
    duration: 142,
    director: 'Frank Darabont',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: false,
    trending: false,
    cast: [
      { name: 'Tim Robbins', character: 'Andy Dufresne' },
      { name: 'Morgan Freeman', character: 'Ellis Boyd "Red" Redding' },
    ],
  },
  {
    title: 'Avengers: Endgame',
    description:
      'After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions.',
    genres: ['Action', 'Adventure', 'Drama'],
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    rating: 8.4,
    releaseDate: new Date('2019-04-26'),
    duration: 181,
    director: 'Anthony and Joe Russo',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: true,
    trending: true,
    cast: [
      { name: 'Robert Downey Jr.', character: 'Tony Stark / Iron Man' },
      { name: 'Chris Evans', character: 'Steve Rogers / Captain America' },
      { name: 'Mark Ruffalo', character: 'Bruce Banner / Hulk' },
    ],
  },
  {
    title: 'Stranger Things',
    description:
      'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.',
    genres: ['Drama', 'Fantasy', 'Horror'],
    poster: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    rating: 8.7,
    releaseDate: new Date('2016-07-15'),
    duration: 50,
    director: 'The Duffer Brothers',
    language: 'English',
    country: 'USA',
    type: 'series',
    seasons: 4,
    episodes: 34,
    featured: true,
    trending: true,
    cast: [
      { name: 'Millie Bobby Brown', character: 'Eleven' },
      { name: 'Finn Wolfhard', character: 'Mike Wheeler' },
      { name: 'Winona Ryder', character: 'Joyce Byers' },
    ],
  },
  {
    title: 'The Godfather',
    description:
      'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genres: ['Crime', 'Drama'],
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLLeHCm3WL0S.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/tmU7GeKVybMWFButWEGl2M4GeiP.jpg',
    rating: 9.2,
    releaseDate: new Date('1972-03-24'),
    duration: 175,
    director: 'Francis Ford Coppola',
    language: 'English',
    country: 'USA',
    type: 'movie',
    featured: false,
    trending: false,
    cast: [
      { name: 'Marlon Brando', character: 'Don Vito Corleone' },
      { name: 'Al Pacino', character: 'Michael Corleone' },
      { name: 'James Caan', character: 'Sonny Corleone' },
    ],
  },
];

const categories = [
  { name: 'Action', description: 'High-octane action and adventure movies' },
  { name: 'Drama', description: 'Compelling dramatic stories' },
  { name: 'Sci-Fi', description: 'Science fiction and futuristic worlds' },
  { name: 'Crime', description: 'Crime, thrillers and mystery' },
  { name: 'Comedy', description: 'Fun and entertaining comedies' },
  { name: 'Horror', description: 'Scary and thrilling horror films' },
  { name: 'Series', description: 'Binge-worthy TV series' },
];

const adminUser = {
  name: 'Super Admin',
  email: 'admin@jeamovie.com',
  password: 'Admin@123',
  role: 'superadmin',
  permissions: { movies: true, users: true, categories: true, admins: true },
};

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([Movie.deleteMany({}), Category.deleteMany({}), Admin.deleteMany({})]);
    console.log('Cleared existing data');

    // Insert movies
    const createdMovies = await Movie.insertMany(movies);
    console.log(`Inserted ${createdMovies.length} movies`);

    // Update categories with featured movies
    const actionMovies = createdMovies.filter((m) => m.genres.includes('Action'));
    const dramaMovies = createdMovies.filter((m) => m.genres.includes('Drama'));
    const scifiMovies = createdMovies.filter((m) => m.genres.includes('Sci-Fi'));
    const crimeMovies = createdMovies.filter((m) => m.genres.includes('Crime'));

    const categoryData = categories.map((cat) => {
      let featuredMovies = [];
      if (cat.name === 'Action') featuredMovies = actionMovies.map((m) => m._id);
      else if (cat.name === 'Drama') featuredMovies = dramaMovies.map((m) => m._id);
      else if (cat.name === 'Sci-Fi') featuredMovies = scifiMovies.map((m) => m._id);
      else if (cat.name === 'Crime') featuredMovies = crimeMovies.map((m) => m._id);
      return { ...cat, featuredMovies };
    });

    await Category.insertMany(categoryData);
    console.log(`Inserted ${categories.length} categories`);

    // Create admin
    await Admin.create(adminUser);
    console.log('Created admin user: admin@jeamovie.com / Admin@123');

    console.log('\nSeed data inserted successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
}

seedData();
