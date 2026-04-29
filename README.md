# 💅 NailPro Studio Supply

Tienda online de insumos de uñas construida con React.

---

## 🚀 Cómo publicar en Vercel (paso a paso)

### Paso 1 — Instalar Git
Si no tenés Git instalado, descargalo desde https://git-scm.com

### Paso 2 — Crear cuenta en GitHub
Entrá a https://github.com y creá una cuenta gratuita.

### Paso 3 — Subir el proyecto a GitHub

Abrí una terminal (o símbolo del sistema) dentro de esta carpeta y ejecutá:

```bash
git init
git add .
git commit -m "primera versión NailPro"
```

Luego en GitHub creá un repositorio nuevo llamado `nailpro-store` (sin agregar nada extra),
copiá la URL que te da y ejecutá:

```bash
git remote add origin https://github.com/TU_USUARIO/nailpro-store.git
git branch -M main
git push -u origin main
```

### Paso 4 — Crear cuenta en Vercel
Entrá a https://vercel.com y hacé clic en **"Sign Up"** → elegí **"Continue with GitHub"**.

### Paso 5 — Publicar
1. En Vercel hacé clic en **"Add New Project"**
2. Buscá tu repositorio `nailpro-store` y hacé clic en **"Import"**
3. Dejá todo como está (Vercel detecta automáticamente que es React)
4. Hacé clic en **"Deploy"**
5. ¡Listo! En 2 minutos tu tienda está en línea con una URL como:
   `https://nailpro-store.vercel.app`

---

## 🌐 Dominio propio (opcional)

Si querés usar tu propio dominio (ej: `www.nailprosupply.com`):
1. Compralo en https://porkbun.com (~$10/año)
2. En Vercel → tu proyecto → **"Settings"** → **"Domains"**
3. Escribí tu dominio y seguí las instrucciones para apuntar los DNS

---

## 💻 Desarrollo local

Para correr el proyecto en tu computadora:

```bash
# Instalar dependencias (solo la primera vez)
npm install

# Iniciar servidor de desarrollo
npm start
```

Abrí http://localhost:3000 en tu navegador.

---

## 📁 Estructura del proyecto

```
nailpro/
├── public/
│   └── index.html        ← página base
├── src/
│   ├── index.js          ← punto de entrada
│   └── App.jsx           ← toda la tienda
├── vercel.json           ← configuración de despliegue
├── package.json          ← dependencias
└── README.md             ← esta guía
```

---

## ✏️ Personalizar

Para cambiar el número de WhatsApp, buscá en `App.jsx`:
```
https://wa.me/573001234567
```
Y reemplazá `573001234567` con tu número (código de país + número sin espacios).

Para cambiar los productos, editá el array `products` al inicio de `App.jsx`.
