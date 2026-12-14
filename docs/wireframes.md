# Wireframes

> Wireframe visual final: [wireframes.svg](wireframes.svg). Puede abrirse directamente en el navegador, Figma o Inkscape.

## 1. Mapa 2D de la isla (vista superior)
```
                 N
        ~~~~~~~~~~~~~~~~~~~~~~
     ~~~~    [CONTACTO]    ~~~~
   ~~~    .-~~~~~~~~~~~-.    ~~~
  ~~    /   (faro/buzón)  \    ~~
 ~~    |                   |    ~~
 ~~ [HABILIDADES]   [PROYECTOS]  ~~
 ~~    |   (taller)  (galería) |  ~~
  ~~    \     [SOBRE MÍ]     /   ~~
   ~~~    '-.  (casa)   .-'   ~~~
     ~~~~     [ENTRADA]     ~~~~
        ~~~~~ (muelle) ~~~~~
```
| Zona | Contenido | Objeto 3D representativo |
|---|---|---|
| Entrada | Punto de inicio del personaje | Muelle |
| Sobre mí | Bio y trayectoria | Casa |
| Habilidades | Tecnologías | Taller / herramientas |
| Proyectos | Proyectos destacados | Galería con pantallas |
| Contacto | Correo, LinkedIn, GitHub | Faro / buzón |

## 2. Flujo de pantallas
```mermaid
flowchart LR
  A[Loading / Bienvenida] -->|Entrar| B[Escena 3D]
  B -->|Clic en objeto o zona| C[Panel de información]
  C -->|Cerrar| B
```

## 3. Pantalla de bienvenida
```
+--------------------------------------+
|     Portafolio 3D · Isla Interactiva |
|     Explora la isla para conocer     |
|     mi trabajo.                      |
|                                      |
|   Arrastrar: rotar cámara            |
|   Rueda: acercar / alejar            |
|                                      |
|   [=========-----]  60%              |
|          ( Entrar )                  |
+--------------------------------------+
```

## 4. Panel de interacción (Sprint 3-4)
```
+--------------------------------------------+
|                 Escena 3D                  |
|                                            |
|        +------------------------+          |
|        | Título de la zona   [X]|          |
|        |------------------------|          |
|        | Descripción / imagen   |          |
|        | [Enlace] [Enlace]      |          |
|        +------------------------+          |
+--------------------------------------------+
```

## 5. Adaptación responsive
- La bienvenida debe caber en pantallas pequeñas y permitir desplazamiento vertical si la altura disponible es limitada.
- En móviles, la ayuda y el selector de idioma permanecen en la parte superior; el control táctil y el cambio de vista se colocan en la parte inferior, respetando las áreas seguras del dispositivo.
- El panel de información se presenta como una hoja inferior en pantallas estrechas y conserva desplazamiento cuando su contenido supera el espacio disponible.
- En escritorio se mantiene el panel lateral y la distribución original de controles.

## 6. Boceto del personaje (referencia para Blender)
- Estilo low-poly estilizado, proporciones chibi (cabeza grande).
- Elementos: mochila, laptop o accesorio de desarrolladora; paleta alineada con la isla.
- Pendiente: boceto a mano/Figma (frente, perfil, espalda).