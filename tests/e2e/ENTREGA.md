# M3 Calidad — Pruebas de Regresión E2E Automatizadas (Enfoque Manual)

**Alumno:** Emiliano Sánchez Moreno
**Fecha:** 30 de abril de 2026
**Flujo seleccionado:** Preregistro de asociado (`/registro-preregistro`)
**Repositorio:** https://github.com/a01722831/Sem6EspinaBifida
**Archivo de pruebas:** [`appespinabifida/tests/e2e/preregistro.spec.ts`](https://github.com/a01722831/Sem6EspinaBifida/blob/rama-emi/appespinabifida/tests/e2e/preregistro.spec.ts)

---

## 1. Definición de Test Cases (QASE)

### TC-01 — Preregistro exitoso con datos válidos (Positivo)

| Campo | Detalle |
|---|---|
| **Descripción** | El usuario llena todos los campos obligatorios del preregistro con datos válidos y envía el formulario; el sistema debe confirmar el envío y reiniciar el formulario. |
| **Precondiciones** | La página `/registro-preregistro` está accesible. |
| **Pasos** | 1. Navegar a `/registro-preregistro`. <br>2. Llenar datos personales (nombre, apellidos, fecha de nacimiento, sexo, CURP de 18 caracteres, teléfono). <br>3. Llenar datos de madre/tutora y padre/tutor. <br>4. Seleccionar relación de contacto de emergencia "Madre" y llenar teléfono. <br>5. Llenar dirección (calle, CP, ciudad, estado). <br>6. Llenar antecedentes médicos. <br>7. Click en "Enviar preregistro". |
| **Datos de entrada** | Nombre: *Emiliano*; Ap. paterno: *Sanchez*; Ap. materno: *Moreno*; Fecha: *2003-05-12*; Sexo: *Masculino*; CURP: *SAME030512HDFNRL09*; Teléfono: *5512345678*; Madre: *Maria Moreno Lopez*; Padre: *Juan Sanchez Garcia*; Contacto emergencia: *Madre / 5587654321*; Dirección: *Av. Reforma 123, 06600, CDMX, CDMX*; Antecedentes: *Sin antecedentes relevantes.* |
| **Resultado esperado** | Aparece el mensaje *"Solicitud registrada en consola..."* (o *"Solicitud enviada correctamente."*) y los campos del formulario se vacían. |

### TC-02 — Validación de campos obligatorios (Negativo)

| Campo | Detalle |
|---|---|
| **Descripción** | Al intentar enviar el formulario completamente vacío, el sistema debe mostrar mensajes de error para los campos obligatorios y no procesar el envío. |
| **Precondiciones** | La página `/registro-preregistro` está accesible. |
| **Pasos** | 1. Navegar a `/registro-preregistro`. <br>2. Sin llenar ningún campo, hacer click en "Enviar preregistro". |
| **Datos de entrada** | (formulario vacío) |
| **Resultado esperado** | Se muestran mensajes de error como *"El nombre es obligatorio"*, *"El apellido paterno es obligatorio"*, *"El CURP es obligatorio"*, *"El teléfono es obligatorio"*. No aparece mensaje de éxito. |

---

## 2. Scripts automatizados en Playwright

Archivo: `appespinabifida/tests/e2e/preregistro.spec.ts`

Configuración: `appespinabifida/playwright.config.ts` (levanta `npm run dev` en `localhost:3000` automáticamente).

**Comando de ejecución:**
```bash
npx playwright test
```

**Resultado de la última corrida:**
```
Running 2 tests using 2 workers

  ✓  TC-02 (negativo): muestra errores al enviar formulario vacío  (1.3s)
  ✓  TC-01 (positivo): envía el formulario con datos válidos        (1.6s)

  2 passed
```

---

## 3. Documentación del proceso de desarrollo

### Tiempo invertido

| Tarea | Tiempo aproximado |
|---|---|
| Lectura del componente `PreregistroRegistroForm.tsx` para identificar selectores y validaciones | ~10 min |
| Instalación y configuración de Playwright (`playwright.config.ts`, instalación de Chromium) | ~5 min |
| Escritura de TC-01 (positivo, formulario completo) | ~15 min |
| Escritura de TC-02 y TC-03 (negativos) | ~10 min |
| Depuración + ejecución | ~10 min |
| **Total** | **~50 min** |

### Decisiones técnicas

- **Selectores por `id`** (`#pr-nombre`, `#pr-curp`, etc.): el formulario ya expone IDs estables en cada input, lo que los hace el selector más confiable y resistente a cambios visuales o de copy. Evita acoplarse a clases de Tailwind que cambian con frecuencia.
- **Selectores semánticos para botones y encabezados** (`getByRole("button", { name: ... })`, `getByRole("heading", ...)`): refuerzan accesibilidad y son más legibles.
- **Selectores por texto para validaciones** (`getByText("El nombre es obligatorio")`): los mensajes de error son la salida observable de la validación, así que validamos exactamente lo que ve el usuario.
- **Sin `waitForTimeout` ni `sleep`**: se usan los auto-waits implícitos de `expect(...).toBeVisible()` para esperar a que React renderice el estado.
- **`webServer` en la config**: Playwright levanta `npm run dev` automáticamente y reusa el servidor si ya está corriendo (`reuseExistingServer: true`), evitando flujos manuales de "primero levantar y luego probar".
- **Verificación post-éxito** (`toHaveValue("")` en `#pr-nombre`): confirma que el formulario se reinició, no solo que apareció un mensaje.
- **Datos hardcoded en el test**: para una prueba E2E pequeña es más legible que un fixture; si crecen los casos se moverá a una factoría.

### Dificultades encontradas y resolución

1. **Identificación del mensaje de éxito**: el componente muestra dos mensajes distintos según haya `onSubmit` o no (*"Solicitud enviada"* vs *"Solicitud registrada"*). Se resolvió usando una expresión regular `/Solicitud (enviada|registrada)/i` para tolerar ambos.
2. **El campo "Teléfono del contacto de emergencia" sólo aparece si la relación es Madre o Padre**: hubo que asegurarse de seleccionar la relación *antes* de intentar llenar el teléfono, porque el input se monta condicionalmente.
3. **Validación de CURP**: la regla actual exige exactamente 18 caracteres, sin verificar formato. Inicialmente probé con CURP "casi válido" y no disparaba el error porque medía 18 caracteres; cambié el dato a uno corto (`ABC123`) para forzar el mensaje específico.
4. **Advertencia de Next.js sobre `middleware` deprecado** durante el arranque de `webServer`: no bloquea la ejecución de los tests (los 3 pasaron en verde) pero queda como pendiente de migración a `proxy`.

### Errores y cómo se resolvieron

- **Error inicial de selector**: intenté `getByLabel("Nombre")` pero el formulario tiene varios labels con la misma palabra (Nombre de la madre, Nombre del padre). Se cambió a `#pr-nombre`, `#pr-m-nombre`, `#pr-p-nombre` (IDs únicos).
- **Posible flakiness del primer arranque**: la primera ejecución tardó más por el build inicial de Next; se aumentó el `webServer.timeout` a 120 s para evitar timeouts en frío.

---

## 4. Reflexión sobre la experiencia manual

Automatizar manualmente (sin generadores de código) me obligó a leer el componente con detalle antes de escribir una sola línea de prueba. Eso resultó ser lo más valioso del ejercicio: identifiqué reglas de negocio que no eran obvias desde la UI (el campo condicional de teléfono de emergencia, la validación específica de longitud del CURP, los dos mensajes distintos de éxito) y eso se convirtió directamente en cobertura de prueba.

El reto principal del enfoque manual es el costo de cambio: cada vez que un selector o un texto se modifica, las pruebas se rompen. La inversión de tiempo en seleccionar **selectores estables (IDs y roles ARIA en lugar de clases de estilo)** se paga sola — los tests se sintieron sólidos sin depender del look & feel.

También aprendí que las pruebas negativas son las que dan más valor: el caso positivo confirma que "funciona", pero los negativos documentan las reglas del sistema. TC-02 y TC-03 actúan como especificación viva: si alguien afloja la validación, la prueba lo detecta.

Comparado con un enfoque grabado/generado, escribir manualmente tomó más tiempo, pero quedó código mucho más limpio, intencional y mantenible. El esfuerzo "real" de la automatización no está en el typing sino en **decidir qué probar y cómo encontrar el elemento correcto** — y eso no se puede delegar a un grabador.
