#!/bin/bash

# 🚀 Script de Publish Automatizado para debug-decorator
# Este script automatiza: commit, tag e publish no npm

set -e  # Para em caso de erro

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Iniciando processo de publish automatizado...${NC}"

# Verificar se estamos no branch main
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo -e "${RED}❌ Erro: Deve estar no branch 'main' para fazer publish${NC}"
    echo -e "${YELLOW}Branch atual: $CURRENT_BRANCH${NC}"
    exit 1
fi

# Verificar se há mudanças não commitadas
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠️  Há mudanças não commitadas. Fazendo commit automático...${NC}"
    
    # Adicionar todas as mudanças
    git add .
    
    # Fazer commit com timestamp
    TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
    git commit -m "🔖 Auto-commit antes do publish - $TIMESTAMP"
    
    echo -e "${GREEN}✅ Commit automático realizado${NC}"
else
    echo -e "${GREEN}✅ Working tree limpo${NC}"
fi

# Ler versão atual do package.json
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo -e "${BLUE}📦 Versão atual: $CURRENT_VERSION${NC}"

# Perguntar nova versão
echo -e "${YELLOW}🔢 Digite a nova versão (ex: 1.0.2, 1.1.0, 2.0.0):${NC}"
read -r NEW_VERSION

if [ -z "$NEW_VERSION" ]; then
    echo -e "${RED}❌ Versão não pode ser vazia${NC}"
    exit 1
fi

# Validar formato da versão (semantic versioning)
if ! [[ $NEW_VERSION =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo -e "${RED}❌ Formato de versão inválido. Use: MAJOR.MINOR.PATCH${NC}"
    exit 1
fi

echo -e "${BLUE}🔄 Atualizando versão para $NEW_VERSION...${NC}"

# Atualizar versão no package.json
npm version $NEW_VERSION --no-git-tag-version

# Fazer build
echo -e "${BLUE}🔨 Fazendo build...${NC}"
npm run build

# Verificar se o build foi bem-sucedido
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build falhou. Abortando publish...${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build realizado com sucesso${NC}"

# Fazer commit da nova versão
echo -e "${BLUE}📝 Fazendo commit da nova versão...${NC}"
git add package.json
git commit -m "🔖 Bump version to $NEW_VERSION - Ready for npm publish"

# Criar tag
echo -e "${BLUE}🏷️  Criando tag v$NEW_VERSION...${NC}"
git tag -a "v$NEW_VERSION" -m "🚀 Release $NEW_VERSION - $(date '+%Y-%m-%d %H:%M:%S')"

# Fazer push do commit e tag
echo -e "${BLUE}📤 Fazendo push para GitHub...${NC}"
git push origin main
git push origin "v$NEW_VERSION"

echo -e "${GREEN}✅ Push realizado com sucesso${NC}"

# Publicar no npm
echo -e "${BLUE}📦 Publicando no npm...${NC}"
npm publish --access public

if [ $? -eq 0 ]; then
    echo -e "${GREEN}🎉 PUBLISH REALIZADO COM SUCESSO!${NC}"
    echo -e "${GREEN}📦 Pacote: @josericardodainese/debug-decorator@$NEW_VERSION${NC}"
    echo -e "${GREEN}🌐 Disponível em: https://www.npmjs.com/package/@josericardodainese/debug-decorator${NC}"
    echo -e "${GREEN}🏷️  Tag: v$NEW_VERSION${NC}"
else
    echo -e "${RED}❌ Erro no publish. Verifique os logs acima.${NC}"
    exit 1
fi

echo -e "${BLUE}✨ Processo de publish finalizado!${NC}"
