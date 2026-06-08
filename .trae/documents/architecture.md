## 1. 架构设计

```mermaid
graph TD
    A["React前端"] --> B["状态管理层 (React Hooks)"]
    B --> C["模拟数据层"]
    B --> D["本地存储 (localStorage)"]
    A --> E["UI组件层"]
    E --> E1["蜂箱总览组件"]
    E --> E2["蜂箱详情组件"]
    E --> E3["产量录入弹窗"]
    E --> E4["声波波形Canvas组件"]
    E --> E5["温湿度曲线组件"]
    C --> F["Mock数据生成器"]
    D --> G["产量记录持久化"]
```

## 2. 技术描述

- **前端框架**: React@18 + TypeScript + Vite
- **样式方案**: TailwindCSS@3
- **状态管理**: React useState + useContext（轻量级，无需额外库）
- **图表绘制**: 原生 Canvas API（声波波形、温湿度曲线）
- **数据持久化**: localStorage（存储产量录入记录）
- **模拟数据**: 内置Mock数据生成器，实时模拟温湿度和声波数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 蜂箱总览页 |
| /hive/:id | 蜂箱详情页 |

注：使用简单的状态切换实现页面路由，无需引入react-router，保持项目精简

## 4. 数据模型

### 4.1 数据类型定义

```typescript
// 蜂箱状态枚举
type HiveStatus = 'normal' | 'warning' | 'critical';

// 蜂箱数据
interface Hive {
  id: string;
  name: string;
  temperature: number;
  humidity: number;
  status: HiveStatus;
  activityLevel: number;
  lastUpdate: Date;
  temperatureHistory: number[];
  humidityHistory: number[];
  soundWaveData: number[];
}

// 产量记录
interface ProductionRecord {
  id: string;
  hiveId: string;
  date: string;
  weight: number;
  note?: string;
  createdAt: Date;
}
```

### 4.2 数据模型关系

```mermaid
erDiagram
    HIVE {
        string id
        string name
        number temperature
        number humidity
        string status
        number activityLevel
    }
    PRODUCTION_RECORD {
        string id
        string hiveId
        string date
        number weight
        string note
    }
    HIVE ||--o{ PRODUCTION_RECORD : has
```

## 5. 模块划分

- **src/components/** - UI组件
  - HiveCard - 蜂箱卡片
  - StatusBadge - 状态标识
  - WaveformCanvas - 声波波形
  - TempHumidityChart - 温湿度曲线
  - ProductionModal - 产量录入弹窗
  - StatusStats - 顶部统计条

- **src/data/** - 数据和模拟
  - mockData.ts - Mock数据生成器
  - storage.ts - localStorage操作

- **src/hooks/** - 自定义Hooks
  - useHiveData.ts - 蜂箱数据管理Hook

- **src/types/** - TypeScript类型定义
  - index.ts

- **src/pages/** - 页面组件
  - OverviewPage - 总览页
  - HiveDetailPage - 详情页
