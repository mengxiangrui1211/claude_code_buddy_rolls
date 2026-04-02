# Claude Code Buddy Roller

刷 Claude Code 宠物的工具脚本。

**开发者**: mengxiangrui

## 文件说明

- `search_legendary.js` - 搜索脚本，用于搜索指定条件的宠物
- `update_final.py` - 更新配置脚本，将找到的 userID 写入配置文件

## 使用方法

### 1. 搜索宠物

编辑 `search_legendary.js` 中的配置参数：

```javascript
const TARGET_RARITY = 'legendary';    // 目标稀有度
const TARGET_SHINY = true;            // 是否要求闪光
const TARGET_SPECIES = 'capybara';    // 目标物种
const MAX_ATTEMPTS = 1000000;         // 最大尝试次数
```

然后运行：

```bash
node search_legendary.js
```

### 2. 更新配置

找到宠物后，运行：

```bash
python update_final.py
```

### 3. 重启 Claude Code

完全关闭 Claude Code，重新启动，运行 `/buddy` 即可看到新宠物。

## 稀有度概率

| 稀有度 | 概率 |
|--------|------|
| Common | 60% |
| Uncommon | 25% |
| Rare | 10% |
| Epic | 4% |
| Legendary | 1% |

## 物种列表

duck, goose, blob, cat, dragon, octopus, owl, penguin, turtle, snail, ghost, axolotl, capybara, cactus, robot, rabbit, mushroom, chonk

## 注意事项

- 闪光概率独立为 1%
- Legendary + Shiny + 指定物种 的概率约为 0.000556%
- 算法使用 FNV-1a 哈希和 Mulberry32 PRNG
- 必须使用 JavaScript 实现，Python 实现有位运算差异
