// Copy server IP to clipboard
document.addEventListener("DOMContentLoaded", () => {
  const copyBtn = document.getElementById("copyBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const serverIP = "YOUR.SERVER.IP.HERE"; // change to your real server IP
      navigator.clipboard.writeText(serverIP).then(() => {
        alert("✅ Server IP copied: " + serverIP);
      });
    });
  }
});
