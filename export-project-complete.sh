#!/bin/bash

# ====================================
# SCRIPT DE EXPORTACIÓN COMPLETA
# PriceBox MVP
# ====================================

OUTPUT="PROJECT_COMPLETE.md"

echo "🚀 Iniciando exportación completa..."

# ====================================
# ENCABEZADO
# ====================================
cat > $OUTPUT << 'EOF'
# 📦 PRICEBOX MVP - CÓDIGO COMPLETO

**Exportado:** $(date)
**Propósito:** Documentación completa para IAs

---
EOF

# ====================================
# ESTRUCTURA DEL PROYECTO
# ====================================
echo -e "\n## 📁 ESTRUCTURA DEL PROYECTO\n" >> $OUTPUT
echo '```
tree -L 3 -I 'node_modules|.next|.git' >> $OUTPUT
echo '```' >> $OUTPUT

# ====================================
# PACKAGE.JSON
# ====================================
echo -e "\n## 📦 DEPENDENCIAS (package.json)\n" >> $OUTPUT
echo '```
cat package.json >> $OUTPUT
echo '```' >> $OUTPUT

# ====================================
# AUTENTICACIÓN
# ====================================
echo -e "\n## 🔐 AUTENTICACIÓN\n" >> $OUTPUT

if [ -d "src/app/auth" ]; then
  for file in src/app/auth/**/*.tsx; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# ONBOARDING
# ====================================
echo -e "\n## 🎯 ONBOARDING\n" >> $OUTPUT

if [ -d "src/app/onboarding" ]; then
  for file in src/app/onboarding/**/*.tsx; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# API ROUTES
# ====================================
echo -e "\n## 🔌 API ROUTES\n" >> $OUTPUT

if [ -d "src/app/api" ]; then
  for file in src/app/api/**/*.ts; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# LIBRERÍAS
# ====================================
echo -e "\n## 🛠️ LIBRERÍAS\n" >> $OUTPUT

if [ -d "src/lib" ]; then
  for file in src/lib/**/*.ts; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# TIPOS
# ====================================
echo -e "\n## 📝 TIPOS (TypeScript)\n" >> $OUTPUT

if [ -d "src/types" ]; then
  for file in src/types/**/*.ts; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# COMPONENTES UI
# ====================================
echo -e "\n## 🎨 COMPONENTES UI\n" >> $OUTPUT

if [ -d "src/components" ]; then
  for file in src/components/**/*.tsx; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# DASHBOARD
# ====================================
echo -e "\n## 📊 DASHBOARD\n" >> $OUTPUT

if [ -d "src/app/dashboard" ]; then
  for file in src/app/dashboard/**/*.tsx; do
    if [ -f "$file" ]; then
      echo -e "\n### 📄 \`$file\`\n" >> $OUTPUT
      echo '```
      cat "$file" >> $OUTPUT
      echo '```' >> $OUTPUT
    fi
  done
fi

# ====================================
# FOOTER
# ====================================
echo -e "\n---\n" >> $OUTPUT
echo "✅ **Exportación completada**" >> $OUTPUT
echo "" >> $OUTPUT
echo "**Total de líneas:** $(wc -l < $OUTPUT)" >> $OUTPUT

# Contar archivos exportados
FILE_COUNT=$(grep -c "### 📄" $OUTPUT)
echo "**Archivos exportados:** $FILE_COUNT" >> $OUTPUT

echo ""
echo "✅ Exportación completada:"
echo "   📄 Archivo: $OUTPUT"
echo "   📊 Líneas: $(wc -l < $OUTPUT)"
echo "   📁 Archivos: $FILE_COUNT"
echo ""
echo "🎯 Siguiente paso: Exportar base de datos de Supabase"
