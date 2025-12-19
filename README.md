# MeteoDZ 🌤️

Real-time weather application for Algerian cities with a sleek, modern UI. Get accurate weather forecasts with support for both metric and imperial units.

![MeteoDZ Preview](./dist/assets/images/screenshot.png)

## ✨ Features

- 🔍 **Search Weather** - Search for weather in 58 Algerian cities
- 🌡️ **Current Weather** - Real-time temperature, humidity, wind speed, and precipitation
- 📅 **7-Day Forecast** - Daily weather predictions with min/max temperatures
- ⏰ **Hourly Forecast** - Hour-by-hour weather updates for each day
- 🔄 **Unit Switching** - Toggle between Metric (°C, km/h, mm) and Imperial (°F, mph, in)
- 🎨 **Modern UI** - Clean, responsive design with smooth animations
- 🌙 **Dark Theme** - Easy on the eyes with a beautiful dark color scheme

## 🚀 Demo

**Live Demo:** [https://alaa-mekibes.github.io/meteoDZ](https://alaa-mekibes.github.io/meteoDZ)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Tailwind CSS v4.1.13
- **JavaScript (ES6+)** - Vanilla JS with OOP
- **Open-Meteo API** - Weather data provider
- **Open-Meteo Geocoding API** - Location coordinates


## 🏗️ Project Structure

```
meteoDZ/
├── dist/
│   ├── assets/
│   │   ├── fonts/          # DM Sans & Bricolage Grotesque fonts
│   │   ├── images/         # Weather icons and UI images
│   │   ├── json/           # Algerian cities data (willayas.json)
│   │   └── favicon/        # Favicon files
│   ├── main.js             # Main JavaScript file
│   └── style.css           # Compiled Tailwind CSS
├── index.html              # Main HTML file
└── README.md
```

## 🔌 API Documentation

### Geocoding API

Get coordinates for Algerian cities:

```
GET https://geocoding-api.open-meteo.com/v1/search?name={city},Algeria&count=1
```

**Example:**
```
https://geocoding-api.open-meteo.com/v1/search?name=oran,Algeria&count=1
```

### Weather Forecast API

#### Current Weather

**Metric (°C, km/h, mm):**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto
```

**Imperial (°F, mph, in):**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch
```

#### Daily Forecast (7 Days)

**Metric:**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto
```

**Imperial:**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch
```

#### Hourly Forecast

**Metric:**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&hourly=temperature_2m,weather_code&timezone=auto
```

**Imperial:**
```
GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&hourly=temperature_2m,weather_code&timezone=auto&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch
```

## 🎯 How to Use

1. **Search for a City:**
   - Click on the search box
   - Type or select an Algerian city from the dropdown
   - Click "Search" or press Enter

2. **Switch Units:**
   - Click the "Units" button in the top-right corner
   - Click "Switch to Imperial" or "Switch to Metric"

3. **View Hourly Forecast:**
   - Select a day from the "Hourly forecast" dropdown
   - Scroll through hourly predictions for that day

## 🌦️ Weather Codes

The app displays different weather conditions:

- ☀️ **Sunny** - Code 0, 1
- ⛅ **Partly Cloudy** - Code 2
- ☁️ **Overcast** - Code 3
- 🌫️ **Fog** - Code 45, 48
- 🌧️ **Drizzle** - Code 51, 53, 55, 56, 57
- 🌧️ **Rain** - Code 61, 63, 65, 66, 67, 80, 81, 82
- ❄️ **Snow** - Code 71, 73, 75, 77, 85, 86
- ⛈️ **Storm** - Code 95, 96, 99

## 🎨 Color Palette

```css
--color-main: hsl(243, 96%, 9%)      /* Background */
--color-box: hsl(243, 27%, 20%)      /* Card background */
--color-box-hover: hsl(243, 23%, 24%) /* Hover state */
--color-secondary: hsl(243, 23%, 30%) /* Borders */
--color-primary: hsl(0, 0%, 100%)     /* White text */
--color-body: hsl(250, 6%, 84%)       /* Body text */
--color-muted: hsl(240, 6%, 70%)      /* Muted text */
--color-orange: hsl(28, 100%, 52%)    /* Accent */
--color-search-btn: hsl(233, 67%, 56%) /* Search button */
```

## 🐛 Known Issues

- None at the moment! Report issues [here](https://github.com/alaa-mekibes/meteoDZ/issues)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Alaa Mekibes**

- GitHub: [@alaa-mekibes](https://github.com/alaa-mekibes)
- Twitter: [@mkbs_alaa](https://twitter.com/mkbs_alaa)

## 🙏 Acknowledgments

- Weather data provided by [Open-Meteo](https://open-meteo.com/)
- Icons and design inspiration from various weather apps
- Fonts: DM Sans and Bricolage Grotesque

## 📊 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

---

**Made with ❤️ for Algeria** 🇩🇿

If you found this project helpful, please give it a ⭐!