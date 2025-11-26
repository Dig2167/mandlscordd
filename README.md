# Glasscord - Modern Discord Clone with Liquid Glass Design

A stunning, fully-featured Discord clone built with Node.js, Socket.IO, and WebRTC, featuring a beautiful liquid glass design with floating orbs, glassmorphism effects, and smooth animations.

## 🚀 Features

### Core Features
- **Real-time Chat**: Instant messaging with WebSocket support
- **Voice/Video Calls**: High-quality WebRTC video and audio calls
- **Direct Messages**: Private conversations between users
- **Friend System**: Add, remove, and manage friends
- **Server Management**: Create and manage Discord-like servers
- **File Sharing**: Upload and share files with drag & drop
- **Emoji Reactions**: React to messages with emojis

### Design Features
- **Liquid Glass Design**: Beautiful glassmorphism UI with floating orbs
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Smooth Animations**: 60fps animations and transitions
- **Dark Theme**: Elegant dark color scheme
- **Glass Effects**: Translucent panels with blur effects
- **Floating Elements**: Animated background orbs and particles

### Technical Features
- **Real-time Communication**: Socket.IO for instant updates
- **WebRTC Calls**: Browser-based video/audio calling
- **Database Storage**: SQLite for persistent data
- **Authentication**: JWT-based user authentication
- **Performance Optimized**: Lazy loading, memory management
- **Cross-browser**: Works in all modern browsers

## 🛠️ Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mandlscord
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   node server.js
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - Register a new account or login

## 📁 Project Structure

```
mandlscord/
├── index.html          # Main HTML structure
├── styles.css          # Liquid glass CSS styling
├── script.js           # Client-side JavaScript
├── server.js           # Node.js server
├── database.js         # Database models
├── performance.js      # Performance optimizations
├── package.json        # Project dependencies
└── README.md          # This file
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3000
```

### Server Configuration
Edit `server.js` to customize:
- Port number
- CORS settings
- File upload limits
- STUN/TURN servers for WebRTC

## 🎮 Usage Guide

### Getting Started
1. **Registration**: Create an account with email and password
2. **Profile Setup**: Add a username and avatar
3. **Explore**: Start messaging friends or join servers

### Chat Features
- **Text Messages**: Send messages in channels or DMs
- **File Uploads**: Drag & drop files to upload
- **Emoji Reactions**: Click messages to add reactions
- **Mentions**: Type @username to mention users

### Voice/Video Calls
- **Start Calls**: Click call button in DMs or voice channels
- **Toggle Audio/Video**: Use control buttons during calls
- **Screen Sharing**: Share your screen with others
- **Call Quality**: Automatic quality adjustment based on connection

### Server Management
- **Create Servers**: Click "+" in server list
- **Channels**: Add text and voice channels
- **Members**: Invite friends to your servers
- **Permissions**: Manage user roles and permissions

## 🎨 Design System

### Color Palette
- **Primary**: #7289DA (Discord blurple)
- **Secondary**: #5865F2 (Deep blue)
- **Success**: #48BB78 (Green)
- **Danger**: #E53E3E (Red)
- **Warning**: #ED8936 (Orange)
- **Background**: rgba(45, 55, 72, 0.85)

### Typography
- **Font Family**: Inter, system fonts
- **Base Font Size**: 16px
- **Line Height**: 1.5
- **Font Weights**: 400, 500, 600, 700

### Spacing
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **Extra Large**: 32px

### Shadows
- **Soft**: 0 8px 32px rgba(0, 0, 0, 0.3)
- **Medium**: 0 16px 64px rgba(0, 0, 0, 0.4)
- **Hard**: 0 4px 16px rgba(0, 0, 0, 0.5)

## 🚀 Performance Features

### Optimizations
- **Lazy Loading**: Images load as needed
- **Memory Management**: Automatic cleanup of unused resources
- **WebSocket Batching**: Reduced network overhead
- **CSS Containment**: Improved rendering performance
- **FPS Monitoring**: Real-time performance tracking

### Best Practices
- **Event Cleanup**: Proper listener removal
- **WebRTC Management**: Efficient peer connection handling
- **DOM Optimization**: Minimal reflows and repaints
- **Asset Optimization**: Compressed images and fonts

## 🔒 Security Features

### Authentication
- JWT tokens with expiration
- Password hashing with bcrypt
- Secure session management

### Data Protection
- Input validation and sanitization
- CSRF protection
- Rate limiting on API endpoints
- Secure file upload validation

## 🌐 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

## 🐛 Troubleshooting

### Common Issues

**Camera/Microphone Access**
- Ensure permissions are granted
- Check browser settings
- Use HTTPS for production

**WebSocket Connection Issues**
- Check firewall settings
- Verify server is running
- Check network connectivity

**WebRTC Problems**
- Use supported browsers
- Check STUN/TURN configuration
- Verify network stability

### Debug Mode
Enable debug logging in browser console:
```javascript
localStorage.debug = 'glasscord:*';
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Discord for the amazing UI/UX inspiration
- Socket.IO for real-time communication
- WebRTC for browser-based calling
- The open-source community for amazing tools

---

**Glasscord** - Bringing the future of communication to your browser with stunning liquid glass design! 🌊✨
