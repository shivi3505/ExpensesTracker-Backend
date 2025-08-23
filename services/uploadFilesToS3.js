const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

const uploadFileToS3 = async (data,fileName)=>{
  try{
const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY,
    secretAccessKey: process.env.AWS_SECRET_KEY,
  },
});


  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: fileName,
    Body: data,
    ACL: "public-read"
  };

  const command = new PutObjectCommand(params);
  await s3.send(command);


return `https://${process.env.S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;}
catch(err){
  console.error('Error:', err);
}


}
module.exports={
    uploadFileToS3
}