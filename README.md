# 📊 Productivity Dashboard

A feature-rich web application designed to boost productivity with task management, time tracking, planning tools, and motivational quotes.

## ✨ Features

### 1. **To-Do List** 📝
- Add new tasks with detailed descriptions
- Mark tasks as important (with visual indicators)
- Delete completed tasks
- Persistent storage using localStorage
- Real-time task rendering

### 2. **Daily Planner** 📅
- Plan your entire day with hourly slots (6:00 AM - 11:00 PM)
- 18 hour time slots for detailed planning
- Auto-save functionality with localStorage
- Easy-to-use input fields for each time slot

### 3. **Motivational Quotes** 💡
- Display random inspirational quotes
- Fetch from external API (dummyjson.com)
- Shows quote content and author
- Automatic quote loading on page load

### 4. **Pomodoro Timer** ⏱️
- 25-minute work sessions, 5-minute breaks
- Start, pause, and reset controls
- Visual session indicator (Work Session / Take a Break)
- Color-coded sessions (green for work, blue for break)

### 5. **Weather Display** 🌤️
- Real-time weather information
- Location-based (currently set to Betul, MP)
- Shows:
  - Current temperature
  - Weather condition
  - Wind speed
  - Humidity percentage
  - Heat index
- Uses weatherapi.com

### 6. **Live Clock & Date** 🕐
- Real-time clock display
- Current date with day of the week
- Updates every second
- 12-hour format (AM/PM)

### 7. **Theme Changer** 🎨
- Toggle between 3 different themes:
  1. **Brown Theme** - Warm and earthy tones
  2. **Dark Cyan Theme** - Dark with vibrant cyan accents
  3. **Light Cream Theme** - Light and elegant design
- Smooth theme switching

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling & Responsive Design
- **JavaScript (Vanilla)** - Functionality
- **localStorage** - Local data persistence
- **APIs Used:**
  - WeatherAPI (weather data)
  - Dummyjson Quotes API (motivational quotes)

## 📦 File Structure

```
├── 1.html          # Main HTML structure
├── 1.css           # Styling and themes
├── 1.js            # All JavaScript functionality
└── README.md       # This file
```

## 🚀 How to Use

1. **Open the application** in a web browser (open `1.html`)
2. **To-Do List**: 
   - Type task name and details
   - Check "imp" for important tasks
   - Click "Add Task"
   - Click "Mark as Completed" to remove tasks

3. **Daily Planner**:
   - Click on time slots and type your plans
   - Data auto-saves to browser storage

4. **Pomodoro Timer**:
   - Click "Start" to begin a 25-minute work session
   - Click "Pause" to pause the timer
   - Click "Reset" to reset to 25:00

5. **Themes**:
   - Click "Change theme" in the navigation bar
   - Cycles through 3 different color schemes

## 💾 Data Storage

All data is stored in the browser's **localStorage**:
- `currentTask` - To-do list items
- `dayPlanData` - Daily planner entries

**Note**: Data persists even after closing the browser but is specific to each device/browser.

## 📡 API Integration

### Weather API
- **Endpoint**: `https://api.weatherapi.com/v1/current.json`
- **Location**: Betul, MP (customizable by changing the `city` variable)
- **Update**: Called on page load

### Quotes API
- **Endpoint**: `https://dummyjson.com/quotes/random`
- **Update**: Called on page load

## 🐛 Known Features/Notes

- Time display formatted with leading zeros (e.g., 09:30 AM)
- Important tasks marked with visual indicator
- Tasks auto-arrange on completion
- Theme preference not persisted (resets on page refresh)
- Weather updates on page load only

## 🔧 Customization

### Change Weather Location
In `1.js`, modify the `city` variable in `weatherfunctionality()`:
```javascript
var city='Betul'  // Change to your city
```

### Modify Pomodoro Duration
In `1.js`, change the `totalSecond` values:
```javascript
var totalSecond = 25*60  // Work session duration
totalSecond = 5*60      // Break duration
```

### Add More Themes
Edit the color variables in `1.css` and add new theme logic in `changeTheme()` function.

## 📝 Browser Compatibility

- Chrome ✅
- Firefox ✅
- Edge ✅
- Safari ✅

## 📄 License

This project is free to use and modify.

## 🎯 Future Improvements

- [ ] Save theme preference to localStorage
- [ ] Persist weather location preference
- [ ] Add task categories/tags
- [ ] Sound notifications for Pomodoro
- [ ] Dark mode by default
- [ ] Mobile app version
- [ ] Statistics/productivity analytics

---

**Made with ❤️ for better productivity**
