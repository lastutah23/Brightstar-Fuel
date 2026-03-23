// Hero Truck Animation (already in CSS, but can add optional speed adjustments)
const truck = document.querySelector('.truck');

let pos = -200;
function moveTruck() {
  pos += 1;
  if(pos > window.innerWidth + 200) pos = -200;
  truck.style.left = pos + 'px';
  requestAnimationFrame(moveTruck);
}
requestAnimationFrame(moveTruck);