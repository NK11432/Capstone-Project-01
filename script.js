function simulateBandwidth() {
  const download = (Math.random() * 10 + 1).toFixed(2); // 1–11 Mbps
  const upload = (Math.random() * 5 + 0.5).toFixed(2);  // 0.5–5.5 Mbps
  
  document.getElementById("download").textContent = download;
  document.getElementById("upload").textContent = upload;
  
  const statusText = document.getElementById("status");
  if (download < 2 || upload < 1) {
    statusText.textContent = "Unstable or Slow Connection";
    statusText.style.color = "red";
  } else {
    statusText.textContent = "Stable Connection";
    statusText.style.color = "green";
  }
}

// Simulate bandwidth every 5 seconds
simulateBandwidth();
setInterval(simulateBandwidth, 5000);
