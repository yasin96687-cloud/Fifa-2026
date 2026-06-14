// Store current channel
let currentChannel = 'tsports';
let currentChannelName = 'T Sports HD';

//live chanel link
const streamUrls = {
  tsports:    'https://www.youtube.com/embed/cOB3nSvju7Q?si=2b1beyD7jesvWONP" title="YouTube video player',
  gazi:       'https://www.youtube.com/embed/ITx_k7uNFP4?si=gsl4bQpLtgUosCnU" title="YouTube video player',
  btv:        'https://www.youtube.com/embed/hIV9NxKT8cY?si=9c4I_EGFNY1tpo5I" title="YouTube video player',
  Jumuna:       'https://www.youtube.com/embed/dpRmnIcjKPs?si=rJQOWVmmXVeMxvP-',
  star:       'https://www.youtube.com/embed/6b_-1NWbnGY?si=xl0tRe7Gr-vwHIia',
  beinsports: 'https://www.youtube.com/embed/live_stream?channel=UCEcNWGHfkrXWj-n8Wab5HNw&autoplay=1&muted=1',
  espn:       'https://www.youtube.com/embed/live_stream?channel=UCiWLfSweyRNmLpgEHekhoAg&autoplay=1&muted=1',
  fox:        'https://www.youtube.com/embed/UCDSmGCEqOHkBYCCJTuBVMlg&autoplay=1&muted=1',
};

function switchChannel(btn, channelId, channelName) {
  document.querySelectorAll('.channel-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  
  currentChannel = channelId;
  currentChannelName = channelName;
  document.getElementById('currentChannelName').textContent = channelName;
  showPlaceholder();
}

function switchChannelByCard(channelId, channelName) {
  currentChannel = channelId;
  currentChannelName = channelName;
  document.getElementById('currentChannelName').textContent = channelName;
  
  document.querySelectorAll('.channel-tab').forEach(t => {
    if(t.textContent.trim() === channelName.trim()) {
      t.classList.add('active');
    } else {
      t.classList.remove('active');
    }
  });
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showPlaceholder();
}

function showPlaceholder() {
  const frame = document.getElementById('playerFrame');
  frame.innerHTML = `
    <div class="stream-placeholder" id="placeholder">
      <div class="ball">⚽</div>
      <h2>FIFA World Cup 2026</h2>
      <p>${currentChannelName} — Live Now</p>
      <button class="play-btn" onclick="loadStream()">▶ লাইভ দেখুন</button>
    </div>
  `;
}

function loadStream() {
  const frame = document.getElementById('playerFrame');
  const url = streamUrls[currentChannel];
  
  // Full sscrem er jonno
  frame.innerHTML = `<iframe
    src="${url}"
    allowfullscreen="true"
    webkitallowfullscreen="true"
    mozallowfullscreen="true"
    allow="autoplay; encrypted-media; picture-in-picture"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"
  ></iframe>`;
}