import fs from 'fs';
import { google } from 'googleapis';

const PACKAGE_NAME = 'com.acore.aaspaass.aaspaass';
const KEY_FILE = 'C:\\path\\to\\play-store-key.json'; // <-- Apni Google Play Service Account JSON key ka path
const AAB_PATH = 'D:\\backen\\playstore-aaspass\\AasPaass_App\\build\\app\\outputs\\bundle\\release\\app-release.aab';
const TRACK = 'internal'; // 'internal', 'alpha', 'beta', ya 'production'

async function uploadToPlayStore() {
  const auth = new google.auth.GoogleAuth({
    keyFile: KEY_FILE,
    scopes: ['https://www.googleapis.com/auth/androidpublisher'],
  });

  const androidpublisher = google.androidpublisher({ version: 'v3', auth });

  // 1. Naya edit session start karein
  const editRes = await androidpublisher.edits.insert({ packageName: PACKAGE_NAME });
  const editId = editRes.data.id;

  // 2. .aab file upload karein
  const bundleRes = await androidpublisher.edits.bundles.upload({
    packageName: PACKAGE_NAME,
    editId,
    media: {
      mimeType: 'application/octet-stream',
      body: fs.createReadStream(AAB_PATH),
    },
  });

  const versionCode = bundleRes.data.versionCode;
  console.log(`Uploaded AAB versionCode: ${versionCode}`);

  // 3. Track par assign karein
  await androidpublisher.edits.tracks.update({
    packageName: PACKAGE_NAME,
    editId,
    track: TRACK,
    requestBody: {
      releases: [{ versionCodes: [String(versionCode)], status: 'completed' }],
    },
  });

  // 4. Play Console release submit/commit karein
  await androidpublisher.edits.commit({ packageName: PACKAGE_NAME, editId });
  console.log(`Successfully released versionCode ${versionCode} to ${TRACK} track!`);
}

uploadToPlayStore().catch((err) => {
  console.error('Upload failed:', err.message);
  process.exit(1);
});
