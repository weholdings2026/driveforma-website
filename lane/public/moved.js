"use strict";
const guide = "https://driveforma.ai/lane" + window.location.hash;
document.getElementById("guide").href = guide;
window.location.replace(guide);
