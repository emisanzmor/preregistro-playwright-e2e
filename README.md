# Preregistro — Pruebas E2E con Playwright

Pruebas automatizadas E2E para el flujo de **Preregistro de asociado** de la aplicación de la Asociación de Espina Bífida.

**Alumno:** Emiliano Sánchez Moreno
**Materia:** TC3005B.107 — M3 Calidad
**Actividad:** Pruebas de Regresión E2E Automatizadas (Enfoque Manual)

## Archivo principal

- [`tests/e2e/preregistro.spec.ts`](tests/e2e/preregistro.spec.ts) — Test cases automatizados (1 positivo + 1 negativo).
- [`tests/e2e/ENTREGA.md`](tests/e2e/ENTREGA.md) — Documento de entrega: definición de Test Cases (QASE), decisiones técnicas, dificultades, reflexión.

## Test Cases cubiertos

| ID | Tipo | Descripción |
|---|---|---|
| TC-01 | Positivo | Preregistro exitoso con datos válidos |
| TC-02 | Negativo | Validación de campos obligatorios al enviar formulario vacío |

Ambos casos están documentados en QASE (proyecto **Espina Bífida**, IDs `EB-1` y `EB-2`) y ejecutados en el Test Run #1.

## Requisitos

- Node.js 18+
- La aplicación principal corriendo en `http://localhost:3000` con la página `/registro-preregistro` accesible.

## Cómo correr las pruebas

```bash
# 1. Instalar dependencias
npm install

# 2. Instalar el navegador de Playwright (solo la primera vez)
npx playwright install chromium

# 3. Levantar la app principal en otra terminal (Next.js)
#    npm run dev    -> http://localhost:3000

# 4. Correr los tests
npm test

# Con la UI interactiva de Playwright
npm run test:ui

# Apuntando a otra URL
BASE_URL=https://mi-deploy.example.com npm test
```

## Resultado esperado

```
Running 2 tests using 2 workers

  ✓  TC-02 (negativo): muestra errores al enviar formulario vacío  (1.3s)
  ✓  TC-01 (positivo): envía el formulario con datos válidos        (1.6s)

  2 passed
```
