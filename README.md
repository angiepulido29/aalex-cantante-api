# AAlex Cantante – API de Gestión de Eventos Musicales

## 1. Integrantes del Equipo y Parámetro N
*Ordenados alfabéticamente por apellido según listado:*

| Orden | Apellidos y Nombres | Número de Lista Oficial |
| :--- | :--- | :---: |
| 1 | **[CAMACHO CASTAÑO ANA MARIA]** | **7** |
| 2 | [PULGARIN DUQUE CAROLINA] | [21] |
| 3 | [PULIDO ANGIE VANESSA] | [22] |

* **Valor de $N$ asignado al equipo:** `7`
* **Porcentaje de recargo calculado ($N \times 2\%$):** `14%`

---

## 2. Definición del Caso de Negocio
**Empresa:** **AAlex Cantante**  
**Actividad Principal:** Prestacion de servicios musicales en vivo para eventos sociales, corporativos y privados, ofreciendo distintos formatos musicales (Solista, Dúo Acústico, Trío, Formato Crossover / Full Band) y gestión logística de agenda y músicos.

**Contexto Tecnológico:** El negocio opera actualmente mediante hojas de calculo en Google Sheets y una aplicación en AppSheet. Esta API REST representa la evolución hacia una arquitectura backend desacoplada para automatizar el agendamiento de presentaciones y el calculo dinamico de tarifas.

**Datos requeridos para agendar un evento (`POST /api/turnos`):**
* `cliente` *(String)*: Nombre de la persona o empresa que contrata.
* `formatoMusical` *(String)*: Agrupación requerida (ej. *Solista*, *Trío Acústico*, *Full Band*).
* `tipoEvento` *(String)*: Naturaleza del evento (ej. *Boda*, *Grado*, *Evento Empresarial*).
* `fechaEvento` *(String)*: Fecha y hora programada para la presentación.
* `precioBase` *(Number)*: Tarifa estándar del formato musical seleccionado.
* `prioritario` *(Boolean)*: Indica si es una reserva urgente o de última hora (`true` aplica el recargo del 14%).

---

## 3. Ejemplos de Prueba (`POST /api/turnos`)

### Caso 1: Creación Exitosa con Recargo Prioritario (`201 Created`)
**Request JSON:**
```json
{
  "cliente": "Restaurante El Mirador",
  "formatoMusical": "Trío Acústico",
  "tipoEvento": "Aniversario",
  "fechaEvento": "2026-12-20 19:30",
  "precioBase": 800000,
  "prioritario": true
}

---
### Caso 2: Error de validación por precio inválido (POST /api/turnos -> 400 Bad Request)

{
  "cliente": "Carlos Ramírez",
  "formatoMusical": "Solista",
  "tipoEvento": "Serenata",
  "fechaEvento": "2026-12-24 21:00",
  "precioBase": -50000,
  "prioritario": false
}

Response (400 Bad Request):

{
  "error": "El campo precioBase debe ser un valor numérico mayor a cero."
}


### Caso 3: Response (201 Created):
{
  "id": 2,
  "cliente": "Restaurante El Mirador",
  "formatoMusical": "Trío Acústico",
  "tipoEvento": "Aniversario",
  "fechaEvento": "2026-12-20 19:30",
  "precioBase": 800000,
  "prioritario": true,
  "porcentajeRecargo": 14,
  "totalPagar": 912000
}

### Caso 4: Consulta de turno inexistente (GET /api/turnos/7 -> 404 Not Found)
Al consultar un identificador que no existe en turnos.json, el servidor responde con estado 404.



Response (404 Not Found):

{
  "error": "No se encontró ninguna reserva de evento con el ID 7."
}

