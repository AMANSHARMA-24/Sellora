import multer from "multer"

const storage = multer.memoryStorage();
//single image
export const singleUpload = multer({ storage }).single("profilePic");

//multiple image
export const multipleUpload = multer({storage}).array("files" , 5);