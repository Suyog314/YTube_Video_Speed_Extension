
document.getElementById("setSpeed").addEventListener("click", () => {
  const input = document.getElementById("speed").value.trim();
  const speed = parseFloat(input);

  // Validate input
  if (isNaN(speed) || speed < 0.25 || speed > 4) {
    alert("Please enter a valid speed between 0.25 and 4");
    return;
  }

  console.log("Clicked! Speed set to:", speed);

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (s) => {
        const video = document.querySelector("video");
        if (video) {
          video.playbackRate = s;
          console.log("Playback speed changed to", s);
        } else {
          console.log("No video found on page");
        }
      },
      args: [speed]
    });
  });
});
