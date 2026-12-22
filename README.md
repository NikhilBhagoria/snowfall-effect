<div align="center">

# ❄️ Snowfall.js

A lightweight, interactive snowfall animation built with HTML5 Canvas
and vanilla JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-brightgreen?style=for-the-badge)

[Live Demo](https://YOUR_USERNAME.github.io/snowfall-js/) ·
[Report a Bug](https://github.com/YOUR_USERNAME/snowfall-js/issues) ·
[Request a Feature](https://github.com/YOUR_USERNAME/snowfall-js/issues)

</div>

---

## About

Snowfall.js creates a calm, atmospheric snowfall effect with layered
particles, gentle drifting, softly blurred foreground flakes, and
cursor-driven movement. It uses the Canvas API and has no frameworks,
dependencies, or build step.

## Features

- Natural snowfall with background, midground, and foreground layers
- Cursor interaction with a soft outward push and swirling motion
- Responsive full-window canvas with high-DPI support
- Reduced-motion preference support
- Particle limit to help keep rendering responsive on large screens
- Plain HTML, CSS, and JavaScript; no dependencies

## Preview

Open `index.html` in a browser to see the effect. To add a preview image or
GIF to this README, save it in the repository and link it here.

## Getting Started

### Clone the repository

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR_USERNAME/snowfall-js.git
cd snowfall-js
```

### Run locally

Open `index.html` directly in a browser, or start a local server from the
project directory:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Project Structure

```text
snowfall-js/
├── index.html   # Page markup
├── styles.css   # Page and canvas styling
├── script.js    # Canvas animation and interaction
└── README.md
```

## Customization

Edit the `settings` object near the top of [`script.js`](script.js):

```javascript
const settings = {
  density: 0.00032,
  speed: 0.65,
  background: "#0f0f0f",
  color: "225, 235, 245",
  mouseRadius: 150,
  mouseStrength: 0.42,
  friction: 0.94,
  maxMouseSpeed: 24,
  maxVelocityX: 5.5,
  maxVelocityY: 5.5
};
```

| Setting | Default | Description |
|---|---:|---|
| `density` | `0.00032` | Snowflake count relative to viewport area |
| `speed` | `0.65` | Overall snowfall speed |
| `background` | `"#0f0f0f"` | Canvas background color |
| `color` | `"225, 235, 245"` | Snow color as an RGB value without `rgb()` |
| `mouseRadius` | `150` | Cursor interaction radius in pixels |
| `mouseStrength` | `0.42` | Strength of cursor influence |
| `friction` | `0.94` | How quickly particle momentum fades |
| `maxMouseSpeed` | `24` | Maximum cursor movement applied per frame |
| `maxVelocityX` | `5.5` | Maximum horizontal particle interaction velocity |
| `maxVelocityY` | `5.5` | Maximum vertical particle interaction velocity |

When the operating system requests reduced motion, the animation lowers
its speed and particle density.

## Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a pull request.

## License

This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ by [NikhilBhagoria](https://github.com/nikhilBhagoria/)

⭐ Star this repository if you like it!

</div>
