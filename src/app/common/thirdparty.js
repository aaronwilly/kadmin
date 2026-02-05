import axios from "axios";
import { UploadClient } from '@uploadcare/upload-client'
import { UpdateVideo, UpdateImage, UpdateKeys, UpdateRoom } from "./api";
import { deleteFile, UploadcareSimpleAuthSchema } from '@uploadcare/rest-client';
import { ConvertImg } from "./function";

export const uploadcareConvertVideo = async ({ body, url }) => {
  try {
    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const uploadcareSimpleAuthSchema = new UploadcareSimpleAuthSchema({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    });

    const file = await client.uploadFile(url);

    const { data } = await axios.post(`https://api.uploadcare.com/convert/video/`, {
      "paths": [
        `${file.uuid}/video/-/size/540x/-/quality/lighter/`
      ],
      "store": "1"
    }, {
      headers: {
        Authorization: `Uploadcare.Simple 6a08f22228a803160997:56c2f66a0876a40d6397`,
        'Content-Type': 'application/json',
        Accept: 'application/vnd.uploadcare-v0.7+json'
      },
    });

    const result = data.result[0];
    const videoUrl = 'https://ucarecdn.com/' + result.uuid + '/';
    const thumb = 'https://ucarecdn.com/' + result.thumbnails_group_uuid + '/nth/0/';

    await deleteFile(
      {
        uuid: file.uuid,
      },
      { authSchema: uploadcareSimpleAuthSchema }
    )

    const res = await UpdateVideo({
      _id: body._id,
      size: file.size / 1000000,
      uploadcare_thumbnail: thumb,
      uploadcare_url: videoUrl,
      // duration: Number(file.videoInfo.duration) / 1000
    })

    console.log('final ====> ', res)

    return res;
  } catch (e) {
    console.log('upload care error ==>', e)
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};

export const uploadcareConvertImage = async (body) => {
  try {

    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const file = await client.uploadFile(body?.imageUrl);

    const res = await UpdateImage({
      _id: body._id,
      size: (file.size / 1000000),
      uploadcare_url: file.cdnUrl,
    })

    return res;
  } catch (e) {
    console.log('upload care error ==>', e)
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};

export const uploadcaretImageUpload = async (body) => {
  try {

    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const file = await client.uploadFile(body);

    return file;
  } catch (e) {
    console.log('upload care error ==>', e)
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};

export const uploadcareConvertRoom = async (body) => {
  try {

    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const file = await client.uploadFile(ConvertImg(body?.banner));

    const res = await UpdateRoom({
      _id: body._id,
      // size: (file.size / 1000000),
      banner: file.cdnUrl,
    })

    return res;
  } catch (e) {
    console.log('upload care error ==>', e)
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};


export const uploadcareConvertKey = async (token_id, url) => {
  try {

    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const file = await client.uploadFile(url);

    const res = await UpdateKeys({
      token_id,
      thumbnail: file.cdnUrl,
    })

    return res;
  } catch (e) {
    console.log('upload care error ==>', e) 
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};

export const uploadcareGetInfoKey = async (token_id, uuid) => {
  try {

    const client = new UploadClient({
      publicKey: '6a08f22228a803160997',
      secretKey: '56c2f66a0876a40d6397',
    })

    const fileInfo = await client.info(uuid);

    const res = await UpdateKeys({
      token_id,
      // thumbnail: file.cdnUrl,
      aspectRatio_thumb: fileInfo.imageInfo.width / fileInfo.imageInfo.height
    })

    return res;
  } catch (e) {
    console.log('upload care error ==>', e)
    // handleAPICatch('updateUserProfile', e, setStatusCode);
    return null;
  }
};