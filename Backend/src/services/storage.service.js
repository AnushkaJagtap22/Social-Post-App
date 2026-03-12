const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    publicKey: "public_qs7gB20rKjqKaJ5PDMXoh/RiFrg=",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: "https://ik.imagekit.io/robiluqtn"
});

async function uploadImage(buffer) {

    const result = await imagekit.files.upload({
        file: buffer.toString("base64"),
        fileName: "image.jpg"
    });

    return result;
}

module.exports = uploadImage;