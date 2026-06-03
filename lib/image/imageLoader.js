


const DB_NAME = "dqja8cymy" //mycloudinary
// const DB_NAME = "da31xzz78"//soulstich

const imageLoader = ({ src, width, quality }) => {
  const cloudinaryBase = `https://res.cloudinary.com/${DB_NAME}/image/upload/`;

  try {
    if (!src.includes("/upload/")) {
      return
    }
  } catch (error) {
    return `${src}?w=${width}&q=${quality || 15}`
  }

  try {
    const cleanedSrc = src.includes(cloudinaryBase)
      ? src.split("/upload/")[1]
      : src;
    if (!cleanedSrc) {
      return `${src}?w=${width}&q=${quality || 15}`;
    }
    return `${cloudinaryBase}w_${width},q_${quality || 15},f_auto/${cleanedSrc}`;
  } catch (error) {
    return `${src}?w=${width}&q=${quality || 15}`;
  }

};

export default imageLoader;
