import * as faceapi from 'face-api.js';
let loaded = false;
export async function loadFaceModel() {
  if (loaded) return;
  const URL = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights';
  await Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri(URL),
    faceapi.nets.faceLandmark68Net.loadFromUri(URL),
    faceapi.nets.faceRecognitionNet.loadFromUri(URL),
  ]);
  loaded = true;
}
export async function getFaceDescriptor(input) {
  const d = await faceapi.detectSingleFace(input, new faceapi.TinyFaceDetectorOptions()).withFaceLandmarks().withFaceDescriptor();
  if (!d) throw new Error("Face nahi mila, seedha dekho camera me");
  return Array.from(d.descriptor);
}
export function getGPS() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("GPS support nahi hai"));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      () => reject(new Error("Location ON kar bhai, GPS nahi mila")),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}