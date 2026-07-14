document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('urlInput');
    const downloadBtn = document.getElementById('downloadBtn');
    const statusMessage = document.getElementById('statusMessage');

    // Optionally auto-detect pixeldrain URLs in clipboard or current tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].url && tabs[0].url.includes('pixeldrain.com/u/')) {
            urlInput.value = tabs[0].url;
        }
    });

    downloadBtn.addEventListener('click', () => {
        statusMessage.classList.add('hidden');
        statusMessage.classList.remove('error', 'success');
        
        let url = urlInput.value.trim();
        
        if (!url) {
            showStatus('Please enter a Pixeldrain URL.', 'error');
            return;
        }

        // Extract ID from full URL or just use the ID
        let fileId = '';
        const regex = /pixeldrain\.com\/u\/([a-zA-Z0-9_-]+)/;
        const match = url.match(regex);
        
        if (match && match[1]) {
            fileId = match[1];
        } else if (/^[a-zA-Z0-9_-]+$/.test(url)) {
            // Assume it's just the ID
            fileId = url;
        } else {
            showStatus('Invalid Pixeldrain URL format.', 'error');
            return;
        }

        const downloadUrl = `https://cdn.pixeldrain.eu.cc/${fileId}?download`;
        
        showStatus('Starting download...', 'success');

        // Opening the URL in a new tab forces the browser to perform a standard navigation.
        // This is necessary for IDM (Internet Download Manager) to intercept the download natively.
        chrome.tabs.create({ url: downloadUrl, active: false });
    });

    function showStatus(text, type) {
        statusMessage.textContent = text;
        statusMessage.classList.remove('hidden', 'error', 'success');
        statusMessage.classList.add(type);
    }
});
