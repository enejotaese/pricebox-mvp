#!/bin/bash

OUTPUT="PROJECT_COMPLETE.md"

echo "🚀 Exportando proyecto completo..."
echo ""

# Limpiar archivo anterior
> $OUTPUT

# ====================================
# ENCABEZADO
# ====================================
cat >> $OUTPUT << 'EOF'
# 📦 PRICEBOX MVP - CÓDIGO COMPLETO

**Fecha de exportación:** 2025-11-08
**Propósito:** Documentación completa para transferir contexto a otras IAs

---
EOF

# ====================================
# ESTRUCTURA
# ====================================
echo "📁 Exportando estructura..."
echo -e "\n## 📁 ESTRUCTURA DEL PROYECTO\n" >> $OUTPUT
echo '```
tree -L 3 -I 'node_modules|.next|.git' >> $OUTPUT
echo '```' >> $OUTPUT

# ====================================
# PACKAGE.JSON
# ====================================
echo "📦 Exportando dependencias..."
echo -e "\n## 📦 DEPENDENCIAS\n" >> $OUTPUT
echo '```
cat package.json >> $OUTPUT
echo '```' >> $OUTPUT

# ====================================
# AUTENTICACIÓN
# ====================================
echo "🔐 Exportando autenticación..."
echo -e "\n## 🔐 SISTEMA DE AUTENTICACIÓN\n" >> $OUTPUT

find src/app/auth -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# ONBOARDING
# ====================================
echo "🎯 Exportando onboarding..."
echo -e "\n## 🎯 ONBOARDING\n" >> $OUTPUT

find src/app/onboarding -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# API ROUTES
# ====================================
echo "🔌 Exportando API routes..."
echo -e "\n## 🔌 API ROUTES\n" >> $OUTPUT

find src/app/api -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### �� \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# LIBRERÍAS
# ====================================
echo "🛠️  Exportando librerías..."
echo -e "\n## 🛠️ LIBRERÍAS Y UTILIDADES\n" >> $OUTPUT

find src/lib -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# TIPOS
# ====================================
echo "📝 Exportando tipos..."
echo -e "\n## 📝 DEFINICIONES DE TIPOS\n" >> $OUTPUT

find src/types -type f \( -name "*.ts" -o -name "*.d.ts" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# COMPONENTES
# ====================================
echo "🎨 Exportando componentes..."
echo -e "\n## 🎨 COMPONENTES UI\n" >> $OUTPUT

find src/components -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# DASHBOARD
# ====================================
echo "📊 Exportando dashboard..."
echo -e "\n## 📊 DASHBOARD\n" >> $OUTPUT

find src/app/dashboard -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# HOOKS
# ====================================
echo "🪝 Exportando hooks..."
echo -e "\n## 🪝 CUSTOM HOOKS\n" >> $OUTPUT

find src/hooks -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read file; do
  echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
  echo '```
  cat "$file" >> $OUTPUT
  echo '```' >> $OUTPUT
  echo "   ✓ $file"
done

# ====================================
# FOOTER
# ====================================
echo -e "\n---\n" >> $OUTPUT
echo "## ✅ RESUMEN DE EXPORTACIÓN" >> $OUTPUT
echo "" >> $OUTPUT
LINES=$(wc -l < $OUTPUT)
FILES=$(grep -c "### 📄" $OUTPUT)
echo "- **Total de líneas:** $LINES" >> $OUTPUT
echo "- **Archivos exportados:** $FILES" >> $OUTPUT
echo "- **Fecha:** $(date)" >> $OUTPUT

echo ""
echo "================================================"
echo "✅ EXPORTACIÓN COMPLETADA"
echo "================================================"
echo "📄 Archivo: $OUTPUT"
echo "📊 Líneas: $LINES"
echo "📁 Archivos: $FILES"
echo ""
echo "🎯 Ahora exporta la base de datos de Supabase"
echo "================================================"
