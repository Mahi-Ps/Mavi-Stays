const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');


cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log("CLOUDINARY CONFIG:", {
    cloud_name: cloudinary.config().cloud_name,
    api_key: cloudinary.config().api_key ? "Loaded" : "Missing",
    api_secret: cloudinary.config().api_secret ? "Loaded" : "Missing"
});

const storage=new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'mavistays',
    allowedFormats: ['jpeg', 'png', 'jpg']
  }
});

module.exports = {
  cloudinary,
  storage
};
