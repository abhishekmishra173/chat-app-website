# Imperial Chat - Real-Time Chat Application

## Project Description
Imperial Chat is a sophisticated real-time chat platform developed for the Unified Mentor skill assessment. It features a luxurious **"Imperial Topaz" theme** with a warm golden/cream palette and glassmorphism effects. Users can join rooms, chat instantly, and personalize their experience by setting custom chat backgrounds from their device gallery.

## Key Features
* **Real-Time Messaging:** Instant message delivery using WebSockets (Socket.io) without page refreshes.
* **Imperial Topaz UI:**
    * A premium aesthetic based on the Imperial Topaz color palette (#FFF8E7, #FFD77A, #E6A520, #7A4A00).
    * Warm, animated background blobs and frosted glass panels.
* **Customization:**
    * **Custom Backgrounds:** Users can upload an image from their device to set as the chat wallpaper.
    * **Reset Default:** A dedicated button to instantly revert to the original theme.
* **Room Management:**
    * **Quick Select:** Choose from "Imperial Hall", "Gold Lounge", or "Topaz Room".
    * **Custom Rooms:** Create and join any custom-named room.
* **User Experience (UX):**
    * **Typing Indicators:** Real-time feedback when other users are composing messages.
    * **Live User Count:** View the number of active nobles in the current room.
    * **System Notifications:** Alerts for user arrivals and departures.
* **Rich Text Formatting:**
    * **Bold:** Wrap text in asterisks (e.g., `*Hello*`).
    * **Italics:** Wrap text in underscores (e.g., `_Hello_`).
    * **Links:** URLs are automatically detected and clickable.

## Technologies Used
* **Frontend:** HTML5, CSS3 (Animations, Glassmorphism), JavaScript.
* **Backend:** Node.js, Express.
* **Real-Time Engine:** Socket.io.

## Prerequisites
Ensure you have **Node.js** installed on your machine.

## Installation Instructions

1.  **Unzip the Project:**
    Extract the contents of the submission folder.

2.  **Open Terminal:**
    Navigate to the project root directory.

3.  **Install Dependencies:**
    Run the following command:
    ```bash
    npm install
    ```

## How to Run
1.  **Start the Server:**
    Run the following command:
    ```bash
    npm start
    ```
    *(Or use `node server.js`)*

2.  **Access the Application:**
    Open your web browser and navigate to:
    `http://localhost:3000`

## Usage Guide

### 1. Joining a Room
* **Enter Username:** Type your desired display name.
* **Select Room:** Use the dropdown to choose a room (e.g., "Gold Lounge") or create a custom one.
* Click **"Enter Chat"**.

### 2. Changing Backgrounds
* **Upload:** Click the **"Change Wallpaper"** button in the sidebar and select an image from your device.
* **Reset:** If a custom background is active, click the **"Reset to Default"** button to return to the Imperial Topaz theme.

### 3. Chatting & Formatting
* Type your message and press **Enter**.
* **Formatting Syntax:**
    * `*Bold Text*` → **Bold Text**
    * `_Italic Text_` → *Italic Text*

## Project Structure
```text
/
├── public/
│   ├── index.html    (Main UI with Imperial layout)
│   ├── style.css     (CSS3 Animations, Imperial Color Palette)
│   └── script.js     (Client-side logic, Background upload handling)
├── server.js         (Node.js Server & Socket.io)
├── package.json      (Dependencies)
└── README.md         (Documentation)