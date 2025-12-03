#!/bin/bash

# 線性代數練習平台 - 自動 Git 提交腳本

# 顏色定義
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 開始自動提交流程...${NC}"

# 1. 添加所有更改
git add .

# 2. 檢查是否有更改
if git diff --staged --quiet; then
  echo -e "${GREEN}✅ 沒有需要提交的更改${NC}"
  exit 0
fi

# 3. 生成提交訊息（可以傳入自定義訊息）
if [ -z "$1" ]; then
  COMMIT_MSG="feat: 自動提交 - $(date '+%Y-%m-%d %H:%M:%S')"
else
  COMMIT_MSG="$1"
fi

# 4. 提交
git commit -m "$COMMIT_MSG"

echo -e "${GREEN}✅ 已提交: $COMMIT_MSG${NC}"

# 5. 顯示狀態
echo -e "${BLUE}📊 當前狀態:${NC}"
git status --short

echo -e "${GREEN}✨ 自動提交完成！${NC}"
