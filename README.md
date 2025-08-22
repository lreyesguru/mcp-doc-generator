# MCP Word Gen (Plantilla MCP)

Servidor MCP para generar documentos Word (.docx) con tu plantilla **Formato Base MCP.docx**.

## Uso rápido

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Ejecuta el servidor:
   ```bash
   npm start
   ```
3. Llama la tool MCP con:
```json
{
  "tool": "write_docx_from_template",
  "input": {
    "templatePath": "templates/FormatoBaseMCP.docx",
    "outputPath": "out/{date}-{title}.docx",
    "titulo": "Título",
    "descripcion": "Descripción breve.",
    "imagenes_y_anotaciones": "Imágenes y anotaciones.",
    "anotaciones": "Anotaciones.",
    "observaciones": "Observaciones importantes.",
    "companias": "Lista de compañías.",
    "notas": "Notas relevantes."
    // No mandes fecha ni autor, se rellenan automático.
  }
}
```

Los archivos generados estarán en `out/`.

---

**Tags soportados en la plantilla**:
- `{{titulo}}`, `{{descripcion}}`, `{{imagenes_y_anotaciones}}`, `{{anotaciones}}`, `{{observaciones}}`, `{{companias}}`, `{{notas}}`, `{{fecha}}`, `{{autor}}`

**Autor:** Luis Felipe Reyes Báez  
**Fecha:** automática
