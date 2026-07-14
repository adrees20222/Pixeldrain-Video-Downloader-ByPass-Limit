# Pixeldrain Video Downloader

An elegant, lightweight Chrome extension designed to download videos and files directly from Pixeldrain URLs with high efficiency. By utilizing optimized download streams, it enables direct downloads seamlessly.

## Features

- **Direct Download Routing**: Streams downloads using high-speed CDN paths to ensure efficient and uninterrupted file transfers.
- **Auto-Detection**: Automatically detects active Pixeldrain (`/u/`) links on your current browser tab for quick, one-click access.
- **External Download Manager Support**: Triggers downloads natively via standard browser navigation, allowing external tools like **Internet Download Manager (IDM)** to intercept and accelerate the transfer.
- **Clean UI**: Features a modern, responsive, and user-friendly user interface.

## Installation

### From Chrome Web Store
You can install the official published version directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/pixeldrain-video-download/blcckejakkpeokfohpkgianieiacpiip).

### Local Installation (Developer Mode)

If you wish to load the source code locally for development or customization:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/adrees20222/Pixeldrain-Video-Downloader-ByPass-Limit.git
   ```
   *(Or download the ZIP file and extract it).*

2. **Open Chrome Extensions**:
   Navigate to `chrome://extensions/` in your Chrome browser.

3. **Enable Developer Mode**:
   Toggle the **Developer mode** switch in the top-right corner of the page.

4. **Load the Extension**:
   Click the **Load unpacked** button in the top-left and select the directory containing this project (the folder with `manifest.json`).

## How to Use

1. Navigate to any Pixeldrain download page (e.g., `https://pixeldrain.com/u/...`).
2. Click the extension icon in your browser toolbar. The URL will be automatically populated.
3. Click the **Download File** button.
4. Alternatively, paste any valid Pixeldrain URL or file ID directly into the input field and click download.

## Project Structure

- `manifest.json`: Configuration, permissions, and metadata of the extension.
- `popup.html` & `style.css`: The interactive interface of the extension.
- `popup.js`: Script containing the download routing logic.
- `background.js`: Service worker placeholder.
- `logo.png`: Extension icon asset.

## License

This project is open-source and available under the [MIT License](LICENSE).
