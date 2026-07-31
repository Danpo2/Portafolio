# Portafolio de Daniel Posada

Portafolio web de una sola página para presentar proyectos audiovisuales, piezas gráficas y herramientas creativas.

## Tecnologías

- HTML5 semántico
- CSS3 responsive
- JavaScript vanilla
- GSAP y ScrollTrigger, cargados desde CDN

## Estructura

```
.
├── assets/
│   ├── images/
│   └── videos/
├── css/styles.css
├── js/main.js
└── index.html
```

Las rutas de los recursos son relativas, por lo que el proyecto funciona tanto en local como al publicarse en GitHub Pages bajo `https://usuario.github.io/nombre-repo/`.

## Uso local

Abre `index.html` en un navegador. Para probar las solicitudes de archivos de forma más parecida a producción, puedes usar cualquier servidor estático local.

## Despliegue en GitHub Pages

1. Sube el proyecto a la rama `main` de GitHub.
2. En el repositorio, abre **Settings** → **Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/(root)`.
5. Guarda los cambios y espera a que GitHub publique el sitio.

La URL final será `https://usuario.github.io/nombre-repo/`.
