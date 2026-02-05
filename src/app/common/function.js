export const HandleAPICatch = (key, message) => {
  console.log(`${key} @@@@@=====>`, message);
}

export const ConvertImg = (cImage) => {
  if (cImage === 'ipfs://null') {
    return null;
  }
  let mImage =
    cImage && cImage.substring(0, 4) === 'ipfs'
      ? 'https://ipfs.moralis.io:2053/ipfs/' +
      cImage.substring(7).replace('ipfs', '')
      : cImage?.replace('ipfs.moralis.io:2053', 'ipfs.moralis.io:2053');

  if (
    mImage &&
    mImage.includes('https://metasalt-youtube-dev.s3.amazonaws.com/assets/')
  ) {
    mImage = mImage?.replace(
      'https://metasalt-youtube-dev.s3.amazonaws.com/assets/',
      'https://d2dpawrikb755t.cloudfront.net/video/',
    );
  }
  if (mImage && mImage.includes('https://klik-medias.s3.amazonaws.com')) {
    mImage = mImage?.replace(
      'https://klik-medias.s3.amazonaws.com',
      'https://d2dpawrikb755t.cloudfront.net',
    );
  }
  return mImage;
};

export const CapitalizeString = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const getDisplayName = (user) =>
  user?.firstName
    ? `${user?.firstName} ${user?.lastName ?? ''}`.trim()
    : user?.username;
