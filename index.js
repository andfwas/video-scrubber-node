const frames = [];
const range = document.getElementById("range");
// const currentFrame = document.getElementById("current-frame");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let stopped = true;
let vidEl;
let videoL;

loadVideo = async(evt) => {
  if (HTMLVideoElement.prototype.requestVideoFrameCallback) {
    
    stopped = false;
    videoL = await getVideoElement();
    console.log(videoL)
    videoL.autoplay = true;
    videoL.muted = true;
    videoL.id = 'video'
    if (vidEl != undefined) {
      vidEl = document.getElementById('video');
      vidEl.style.display = 'none'
    }

    const drawingLoop = async(timestamp, frame) => {
      
      const bitmap = await createImageBitmap(videoL);
      const index = frames.length;
      
      frames.push(bitmap);
      if (frames.length === 1) {
        ctx.drawImage(frames[0], 0, 0);
      }

      if (!videoL.ended && !stopped) {
        videoL.requestVideoFrameCallback(drawingLoop);
      }

      
    };
    
    // the last call to rVFC may happen before .ended is set but never resolve
    videoL.requestVideoFrameCallback(drawingLoop);
  } else {
    console.error("your browser doesn't support this API yet");
  }
};

range.onchange = () => {
  range.max = frames.length;
  const frame = range.value != 0 ? frames[range.value - 1] : frames[0];
  canvas.width = frame.width;
  canvas.height = frame.height;
  ctx.drawImage(frame, 0, 0);
  currentFrame.textContent = `Frame: ${range.value}`;
}

range.addEventListener('input', range.onchange, false)

async function getVideoElement() {
  const video = document.createElement("video");
  video.crossOrigin = "anonymous";
  video.src = "./media/video2.MP4";
  document.body.append(video);
  await video.play();
  return video;
}