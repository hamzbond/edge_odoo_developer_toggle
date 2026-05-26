const toggleSwitch = document.getElementById('toggleSwitch');

// Cek status URL saat popup dibuka untuk mengatur posisi awal toggle
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const url = new URL(tabs[0].url);
  toggleSwitch.checked = url.searchParams.has('debug');
});

// Deteksi saat toggle digeser
toggleSwitch.addEventListener('change', async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // Menjalankan inject.js untuk merubah URL
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['inject.js']
  });

  // Menutup popup setelah 300ms agar animasinya sempat terlihat
  setTimeout(() => window.close(), 300);
});