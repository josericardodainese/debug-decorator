#!/bin/bash

# 🚀 Script de Publish Automatizado para debug-decorator
# Este script automatiza: commit, tag e publish no npm

set -e  # Para em caso de erro

# Verificar se é modo de teste
DRY_RUN=false
if [[ "$1" == "--test" || "$1" == "-t" ]]; then
    DRY_RUN=true
    echo -e "${YELLOW}🧪 MODO DE TESTE ATIVADO - Nenhuma ação real será executada${NC}"
fi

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
    
    if [ "$DRY_RUN" = true ]; then
        echo -e "${BLUE}🧪 [TESTE] Simulando: git add .${NC}"
        echo -e "${BLUE}🧪 [TESTE] Simulando: git commit -m \"🔖 Auto-commit antes do publish - $(date '+%Y-%m-%d %H:%M:%S')\"${NC}"
        echo -e "${GREEN}✅ [TESTE] Commit automático simulado${NC}"
    else
        # Adicionar todas as mudanças
        git add .
        
        # Fazer commit com timestamp
        TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')
        git commit -m "🔖 Auto-commit antes do publish - $TIMESTAMP"
        
        echo -e "${GREEN}✅ Commit automático realizado${NC}"
    fi
else
    echo -e "${GREEN}✅ Working tree limpo${NC}"
fi

# Ler versão atual do package.json
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo -e "${BLUE}📦 Versão atual: $CURRENT_VERSION${NC}"

# Perguntar tipo de incremento
echo -e "${YELLOW}🔢 Escolha o tipo de incremento:${NC}"
echo -e "${BLUE}   1) patch (1.0.1 → 1.0.2) - correções de bugs${NC}"
echo -e "${BLUE}   2) minor (1.0.1 → 1.1.0) - novas funcionalidades${NC}"
echo -e "${BLUE}   3) major (1.0.1 → 2.0.0) - mudanças incompatíveis${NC}"
echo -e "${YELLOW}Digite o número (1, 2 ou 3):${NC}"
read -r VERSION_TYPE

# Validar escolha
case $VERSION_TYPE in
    1)
        VERSION_INCREMENT="patch"
        echo -e "${BLUE}🔄 Incrementando PATCH...${NC}"
        ;;
    2)
        VERSION_INCREMENT="minor"
        echo -e "${BLUE}🔄 Incrementando MINOR...${NC}"
        ;;
    3)
        VERSION_INCREMENT="major"
        echo -e "${BLUE}🔄 Incrementando MAJOR...${NC}"
        ;;
    *)
        echo -e "${RED}❌ Opção inválida. Use 1, 2 ou 3.${NC}"
        exit 1
        ;;
esac

# Calcular nova versão usando semver
echo -e "${BLUE}🔄 Calculando nova versão...${NC}"
NEW_VERSION=$(npm version $VERSION_INCREMENT --no-git-tag-version --dry-run | sed 's/v//')

if [ -z "$NEW_VERSION" ]; then
    echo -e "${RED}❌ Erro ao calcular nova versão${NC}"
    exit 1
fi

echo -e "${BLUE}🔄 Nova versão calculada: $NEW_VERSION${NC}"

# Confirmar versão
echo -e "${YELLOW}✅ Confirmar incremento para versão $NEW_VERSION? (y/N):${NC}"
echo -e "${BLUE}   Versão atual: $CURRENT_VERSION${NC}"
echo -e "${BLUE}   Nova versão: $NEW_VERSION${NC}"
echo -e "${YELLOW}   Digite 'y' para confirmar ou qualquer tecla para cancelar:${NC}"
read -r CONFIRM

if [[ ! $CONFIRM =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}⚠️  Publish cancelado pelo usuário${NC}"
    exit 0
fi

# Aplicar incremento real
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: npm version $VERSION_INCREMENT --no-git-tag-version${NC}"
    echo -e "${GREEN}✅ [TESTE] Incremento de versão simulado${NC}"
else
    echo -e "${BLUE}🔄 Aplicando incremento para $NEW_VERSION...${NC}"
    npm version $VERSION_INCREMENT --no-git-tag-version
fi

# Fazer build
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: npm run build${NC}"
    echo -e "${GREEN}✅ [TESTE] Build simulado com sucesso${NC}"
else
    echo -e "${BLUE}🔨 Fazendo build...${NC}"
    npm run build
    
    # Verificar se o build foi bem-sucedido
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Build falhou. Abortando publish...${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Build realizado com sucesso${NC}"
fi

# Fazer commit da nova versão
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: git add package.json${NC}"
    echo -e "${BLUE}🧪 [TESTE] Simulando: git commit -m \"🔖 Bump version to $NEW_VERSION - Ready for npm publish\"${NC}"
    echo -e "${GREEN}✅ [TESTE] Commit da nova versão simulado${NC}"
else
    echo -e "${BLUE}📝 Fazendo commit da nova versão...${NC}"
    git add package.json
    git commit -m "🔖 Bump version to $NEW_VERSION - Ready for npm publish"
fi

# Criar tag
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: git tag -a \"v$NEW_VERSION\" -m \"🚀 Release $NEW_VERSION - $(date '+%Y-%m-%d %H:%M:%S')\"${NC}"
    echo -e "${GREEN}✅ [TESTE] Tag simulado${NC}"
else
    echo -e "${BLUE}🏷️  Criando tag v$NEW_VERSION...${NC}"
    git tag -a "v$NEW_VERSION" -m "🚀 Release $NEW_VERSION - $(date '+%Y-%m-%d %H:%M:%S')"
fi

# Fazer push do commit e tag
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: git push origin main${NC}"
    echo -e "${BLUE}🧪 [TESTE] Simulando: git push origin \"v$NEW_VERSION\"${NC}"
    echo -e "${GREEN}✅ [TESTE] Push simulado com sucesso${NC}"
else
    echo -e "${BLUE}📤 Fazendo push para GitHub...${NC}"
    git push origin main
    git push origin "v$NEW_VERSION"
    
    echo -e "${GREEN}✅ Push realizado com sucesso${NC}"
fi

# Publicar no npm
if [ "$DRY_RUN" = true ]; then
    echo -e "${BLUE}🧪 [TESTE] Simulando: npm publish --access public${NC}"
    echo -e "${GREEN}🎉 [TESTE] PUBLISH SIMULADO COM SUCESSO!${NC}"
    echo -e "${GREEN}📦 [TESTE] Pacote: @josericardodainese/debug-decorator@$NEW_VERSION${NC}"
    echo -e "${GREEN}🌐 [TESTE] Disponível em: https://www.npmjs.com/package/@josericardodainese/debug-decorator${NC}"
    echo -e "${GREEN}🏷️  [TESTE] Tag: v$NEW_VERSION${NC}"
else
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
fi

echo -e "${BLUE}✨ Processo de publish finalizado!${NC}"
