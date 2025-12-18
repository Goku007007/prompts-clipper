# 📋 Prompts Clipper

A sleek Chrome extension for saving, managing, and instantly copying your LLM prompts to clipboard.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🎯 Purpose

Stop retyping the same prompts! **Prompts Clipper** lets you:

- Save your frequently used LLM prompts with custom titles
- Instantly copy any prompt to clipboard with one click
- Edit and organize your prompt library
- Keep prompts synced across browser sessions

Perfect for developers, writers, and anyone who uses ChatGPT, Claude, Gemini, or other AI tools daily.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **Add Prompts** | Create prompts with custom titles like "Email Finder", "Code Review" |
| 📋 **One-Click Copy** | Copy any prompt to clipboard instantly |
| ✏️ **Edit Anytime** | Modify your prompts whenever needed |
| 🗑️ **Delete** | Remove prompts you no longer need |
| 💾 **Auto-Save** | All prompts persist in Chrome's local storage |
| 🌙 **Dark Mode** | Automatic dark theme support |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Popup structure |
| **CSS3** | Modern styling with animations |
| **JavaScript (ES6+)** | Core logic and Chrome API integration |
| **Chrome Extension API** | Storage, clipboard access |
| **Manifest V3** | Latest Chrome extension standard |

---

## 📦 Installation

### From Source (Developer Mode)

1. **Clone this repository**
   ```bash
   git clone https://github.com/Goku007007/prompts-clipper.git
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top right)

3. **Load the extension**
   - Click **"Load unpacked"**
   - Select the `prompts-clipper` folder

4. **Pin the extension**
   - Click the puzzle piece icon in Chrome toolbar
   - Pin "Prompts Clipper" for easy access

---

## 🚀 How to Use

### Adding a New Prompt

1. Click the **Prompts Clipper** icon in your Chrome toolbar
2. Click the **"+ Add Prompt"** button
3. Enter a **title** (e.g., "Email Finder", "Bug Report Template")
4. Paste or type your **prompt content**
5. Click **Save**

### Copying a Prompt

1. Find your prompt in the list
2. Click the **📋 Copy** button
3. The prompt is now in your clipboard!
4. Paste it anywhere (Ctrl/Cmd + V)

### Editing a Prompt

1. Click the **✏️ Edit** button on any prompt
2. Modify the title or content
3. Click **Save** to update

### Deleting a Prompt

1. Click the **🗑️ Delete** button on any prompt
2. The prompt is removed immediately

---

## 📁 Project Structure

```
prompts-clipper/
├── manifest.json     # Chrome extension configuration
├── popup.html        # Extension popup UI
├── popup.css         # Styles and animations
├── popup.js          # Core functionality
├── icons/            # Extension icons (16, 48, 128px)
│   ├── icon16.svg
│   ├── icon48.svg
│   └── icon128.svg
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

---

## 🔒 Permissions

This extension requests minimal permissions:

| Permission | Why It's Needed |
|------------|-----------------|
| `storage` | Save your prompts locally in Chrome |
| `clipboardWrite` | Copy prompts to your clipboard |

**No data is sent to external servers.** Everything stays on your device.

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with ❤️ for the AI community
- Inspired by the need to stop retyping prompts every single day

---

## 📞 Contact

**Gokul Nandakumar**

- GitHub: [@Goku007007](https://github.com/Goku007007)

---

*If you find this useful, give it a ⭐ on GitHub!*
