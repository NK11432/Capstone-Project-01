# Internet Usage Dashboard

A lightweight, accessible web dashboard designed for rural students to monitor their internet connection and usage.

## 🎯 Purpose

This dashboard provides a simple, secure interface for students in rural areas with limited internet connectivity to:
- Monitor real-time bandwidth (download/upload speeds)
- Check connection stability
- Track daily internet usage

## 📁 Project Structure

```
/vercel/sandbox/
├── index.html      # Main dashboard page
├── styles.css      # Styling and layout
├── script.js       # Bandwidth simulation logic
└── DASHBOARD/      # Original source files (Word documents)
```

## 🚀 Getting Started

### Running the Dashboard

1. **Using Python's built-in server:**
   ```bash
   python3 -m http.server 8000
   ```

2. **Using Node.js (if available):**
   ```bash
   npx http-server -p 8000
   ```

3. **Open in browser:**
   Navigate to `http://localhost:8000`

## ✨ Features

### Current Bandwidth Monitor
- Displays real-time download speeds (1-11 Mbps range)
- Displays real-time upload speeds (0.5-5.5 Mbps range)
- Updates automatically every 5 seconds

### Connection Status
- **Green "Stable Connection"**: Download ≥ 2 Mbps AND Upload ≥ 1 Mbps
- **Red "Unstable or Slow Connection"**: Download < 2 Mbps OR Upload < 1 Mbps

### Daily Usage Tracker
- Shows simulated weekly usage data
- Helps students track their internet consumption

## 🎨 Design Features

- **Lightweight**: Minimal dependencies, fast loading
- **Accessible**: ARIA labels, keyboard navigation support
- **Responsive**: Works on mobile and desktop devices
- **Clean UI**: Professional blue/white color scheme
- **Secure**: No external dependencies or tracking

## 🔧 Technical Details

- **Pure HTML/CSS/JavaScript** - No frameworks required
- **No external dependencies** - Works offline after initial load
- **Accessibility compliant** - WCAG-friendly design
- **Cross-browser compatible** - Works on all modern browsers

## 📊 Bandwidth Simulation

The current implementation simulates bandwidth data for demonstration purposes. In a production environment, this would be replaced with actual network monitoring APIs or backend services.

## 🎓 Capstone Project

This is a prototype developed as part of a capstone project focused on providing internet monitoring tools for rural students with limited connectivity.

---

**© 2025 Capstone Project**
