# 关卡作者署名

[下载 LevelCredits-1.0.0.zip](https://github.com/LeonIdris/PVZ2GE-LevelCredits/releases/download/v1.0.0/LevelCredits-1.0.0.zip) · 适用于 PVZ2GE 0.16.31，需开启 GP-Next 的 JS Modding

战斗开始时，游戏会用原有的文字动画显示一次关卡作者的名字。重开关卡后会再显示一次。

比如功夫世界第 4 关会显示「关卡作者：莱池_余垛」。神秘埃及的 35 关都没填署名，因此会直接开始战斗。

## 安装

1. 下载上方的 ZIP 安装包，无需解压。GitHub 自动生成的 Source code 压缩包仅供查看源码。
2. 在游戏中按 F9 打开 GP-Next，进入「设置 → 实验性功能」，开启 JS Modding。
3. 在「模组 → 导入 ZIP」中选择下载的安装包，勾选「关卡作者署名」，保存并按提示应用或重启游戏。
4. 进入功夫世界第 4 关，等「准备、安放、种植」结束后查看署名。

## 哪些关卡会显示名字？

模组只读取当前关卡的 `LevelDefinition.objdata.WrittenBy`，不会改动关卡文件或存档。每日关卡和自定义关卡也遵循这条规则。只填写了 `Information.Author` 的关卡不会显示署名。

在 0.16.31 的 1,368 条关卡记录中，有 569 条填写了署名。已用这些记录离线测试首次开战、重复触发和重开关卡的显示逻辑，尚未在游戏中验证动画效果。
