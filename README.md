# Dogstudio 3D Interactive Portfolio Clone

An interactive, high-end 3D portfolio website clone inspired by the award-winning **Dogstudio** site. This project combines modern frontend styling with immersive 3D graphics, advanced custom shader transitions, and scroll-linked animations.

---

## 🚀 Key Features

* **Interactive 3D Dog Model**: A detailed 3D model of a dog loaded in real-time, complete with a idle animation cycle playing continuously.
* **Scroll-Linked 3D Transform Timeline**: The dog's 3D position, rotation, and size are synchronized with the page's scroll position via GSAP and ScrollTrigger.
* **Custom Shader Matcap Morphing**: Smooth visual transitions between different Matcap textures (color schemes/materials) on the dog model, triggered when hovering over project names.
* **Dynamic Full-Screen Backgrounds**: Background layers change colors and reveal high-resolution project images on project hover states.
* **Responsive Typography & Design**: Leverages premium custom fonts and Tailwind CSS for a modern, bold creative studio aesthetic.

---

## 🛠️ Technology Stack

1. **React**: Component-based user interface architecture.
2. **Vite**: Ultra-fast build tool and dev server.
3. **Three.js**: The underlying WebGL 3D rendering engine.
4. **React Three Fiber (R3F)**: A React wrapper for Three.js that lets us write 3D scenes as declarative components.
5. **React Three Drei**: A collection of high-quality helpers for R3F, used for loading the glTF model (`useGLTF`), animations (`useAnimations`), and texture maps (`useTexture`).
6. **GSAP (GreenSock Animation Platform)**: Standard for premium web animations, utilizing `@gsap/react` for integration, `ScrollTrigger` for scroll-linked timelines, and tween engines to animate shader values.
7. **Tailwind CSS**: Utility-first CSS framework for fast styling.

---

## 📂 Project Directory Structure

```text
Dog-studio/
├── public/                 # Static assets
│   ├── font/               # Custom premium web fonts (Gilroy, GTSectraDisplay, Heebo)
│   ├── matcap/             # 20+ Matcap texture PNGs for shader styling
│   ├── models/             # Compressed glTF 3D model (dog.drc.glb)
│   ├── background.png      # Default background graphic
│   ├── dog_normals.jpg     # Normal map for adding surface detail to the dog mesh
│   └── [project-images].png# Cover images for various showcased projects
├── src/
│   ├── assets/             # Internal asset files
│   ├── components/
│   │   ├── Dog.jsx         # Sets up the R3F Canvas and handles fixed positioning
│   │   └── Scene.jsx       # The core 3D scene (model loader, animations, shaders, GSAP)
│   ├── App.jsx             # Main layout, containing typography, page sections, and the 3D canvas
│   ├── index.css           # Global CSS importing Tailwind and defining font faces & hover states
│   └── main.jsx            # React root mount script
├── package.json            # Scripts, dependencies, and configuration
├── vite.config.js          # Vite and Tailwind configuration
└── eslint.config.js        # Linter rules
```

---

## 🔌 Getting Started

Follow these steps to run the project on your local machine:

### Prerequisites

Ensure you have **Node.js** (version 18+ recommended) and **npm** installed.

### Installation

1. **Clone the repository** (or navigate to the workspace directory):
   ```bash
   cd Dog-studio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Click on the local address printed in the terminal (usually `http://localhost:5173`).

---

## 🧠 Technical Deep-Dive: How it Works

The magic of this clone lies in how the 3D graphics interact with HTML elements and scroll gestures.

### 1. Scroll-Linked 3D Animation
In [Scene.jsx](file:///e:/Cohort/Projects/Dog-studio/src/components/Scene.jsx), we register a GSAP timeline with `ScrollTrigger` targeting the page's sections:
```javascript
useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#section1',
      endTrigger: '#section3',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1 // Smoothly links animation playhead to scroll speed
    }
  });

  // Animates the position and rotation of the 3D model dynamically on scroll
  tl.to(modelRef.current.scene.position, { z: "-=2.5", y: "+=0.2" })
    .to(modelRef.current.scene.rotation, { x: "+=0.3" })
    .to(modelRef.current.scene.rotation, { y: "-=2.9" }, "third")
    .to(modelRef.current.scene.position, { x: "-=1.8", z: "+=2", y: "-2" }, "third");
}, []);
```

### 2. Custom Shader Matcap Transitions
Instead of instantly swapping materials on hover (which looks jarring), the project overrides the dog's `MeshMatcapMaterial` compile step using `onBeforeCompile`.

By injecting custom shader code:
* We pass two textures (`uMatcapTexture1` and `uMatcapTexture2`) representing the target and source materials.
* We pass a progress float (`uProgress`).
* The fragment shader performs a smooth transition across the model's geometry coordinates using a `mix` function combined with a `smoothstep`:

```glsl
// Custom fragment shader modification injected in onBeforeCompile
uniform sampler2D uMatcapTexture1;
uniform sampler2D uMatcapTexture2;
uniform float uProgress;

void main() {
  vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
  vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
  float transitionFactor = 0.5;
  
  // Creates a directional gradient transition along the model's local coordinates
  float progress = smoothstep(uProgress - transitionFactor, uProgress, (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5);

  vec4 matcapColor = mix(matcapColor2, matcapColor1, progress);
}
```

When you hover over a project title, GSAP animates `material.current.uProgress` from `0.0` to `1.0` (or vice-versa), causing the colors to sweep beautifully across the dog's body!

### 3. Background Swapping (CSS + JS)
Hovering over a project title adds a listener that assigns a new texture to the shader's `uMatcap1` uniform and triggers the transition. Concurrently, CSS selectors in [index.css](file:///e:/Cohort/Projects/Dog-studio/src/index.css) use the `:has()` parent selector to reveal full-screen project images fixed in the background:
```css
main:has(#section2 .title[img-title='tomorrowland']:hover) #tomorrowland {
  opacity: 1;
  width: 100%;
  height: 100%;
}
```

---

## ✍️ Customization Guidelines

* **Adding a New Project**:
  1. Add your project HTML title block inside `#section2` in [App.jsx](file:///e:/Cohort/Projects/Dog-studio/src/App.jsx). Give it a unique `img-title` attribute.
  2. Put your background image in `/public` and define a corresponding CSS rule in [index.css](file:///e:/Cohort/Projects/Dog-studio/src/index.css) to display it on hover.
  3. Register mouse event listeners inside `useEffect` in [Scene.jsx](file:///e:/Cohort/Projects/Dog-studio/src/components/Scene.jsx) to assign your preferred matcap texture (e.g., `mat1` to `mat20`) and animate `uProgress` via GSAP.
