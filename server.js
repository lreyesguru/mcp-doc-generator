#!/usr/bin/env node

import fs from "fs";
import path from "path";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import promptSync from "prompt-sync";
import { fileURLToPath } from "url";

// Ruta absoluta a la plantilla (siempre funcionará)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templatePath = path.join(__dirname, "templates/FormatoBaseMCP.docx");

const prompt = promptSync();

function slug(s) {
  return (s || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s\-_.]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase();
}

const now = new Date();
const YYYY = now.getFullYear();
const MM = String(now.getMonth()+1).padStart(2,"0");
const DD = String(now.getDate()).padStart(2,"0");
const DATE = `${YYYY}-${MM}-${DD}`;

// Pide los datos por consola
const answers = {
  titulo: prompt("Título: "),
  descripcion: prompt("Descripción: "),
  imagenes_y_anotaciones: prompt("Imágenes y anotaciones: "),
  anotaciones: prompt("Anotaciones: "),
  observaciones: prompt("Observaciones: "),
  companias: prompt("Compañías: "),
  notas: prompt("Notas: ")
};

// Carpeta de salida siempre relativa a donde ejecutes
const outputDir = path.join(process.cwd(), "out");
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const outputPath = path.join(
  outputDir,
  `${DATE}-${slug(answers.titulo)}.docx`
);

const content = fs.readFileSync(templatePath, "binary");
const zip = new PizZip(content);
const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });

doc.setData({
  ...answers,
  fecha: DATE,
  autor: "Luis Felipe Reyes Báez"
});

try { doc.render(); }
catch (e) { throw new Error(`Error al renderizar DOCX: ${e.message}`); }

const buf = doc.getZip().generate({ type: "nodebuffer" });
fs.writeFileSync(outputPath, buf);

console.log("\n✅ Documento generado en:", outputPath);
