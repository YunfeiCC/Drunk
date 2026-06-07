
## 1. Architecture Design
纯前端应用，使用 React + Zustand 进行状态管理，数据存储在 localStorage 中

```mermaid
graph TB
    A["React Frontend"] --> B["Zustand State Management"]
    B --> C["localStorage Persistence"]
    A --> D["React Router"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端应用)
- Database: localStorage
- State Management: Zustand
- Routing: React Router DOM

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 配方探索页 - 根据材料筛选可调制的鸡尾酒 |
| /materials | 材料管理页 - 管理所有材料 |
| /recipes | 配方管理页 - 查看所有配方 |
| /recipes/:id | 配方详情页 - 查看/编辑单个配方 |
| /recipes/new | 新建配方页 - 添加新配方 |

## 4. API Definitions (if backend exists)
不适用（纯前端应用）

## 5. Server Architecture Diagram (if backend exists)
不适用（纯前端应用）

## 6. Data Model

### 6.1 Data Model Definition


### 6.2 Data Definition Language
不适用（使用 localStorage 存储）

### 6.3 Initial Data
应用将包含一些初始的示例材料和配方，帮助用户快速上手。
