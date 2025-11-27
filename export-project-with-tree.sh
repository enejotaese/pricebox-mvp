#!/bin/bash

OUTPUT="PROJECT_EXPORT.md"

echo "# 📦 PRICEBOX MVP - EXPORTACIÓN COMPLETA" > $OUTPUT
echo "" >> $OUTPUT
echo "**Fecha:** $(date)" >> $OUTPUT
echo "" >> $OUTPUT

# ====================================
# PARTE 1: ESTRUCTURA CON TREE (VISUAL)
# ====================================
echo -e "\n## 📁 ESTRUCTURA DEL PROYECTO\n" >> $OUTPUT
echo '```
tree -L 3 -I 'node_modules|.next|.git' >> $OUTPUT
echo '```' >> $OUTPUT

# Resto del script igual que antes...
# (Copia todo lo demás del script anterior)
