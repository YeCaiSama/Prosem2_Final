# External Response — A Machine Oracle

这是一个以英文为主的滚动式互动作品。页面直接加载项目中的筊杯 STL，而不是用二维图形模拟筊杯；Three.js 将同一个实体模型转换为 low-poly 数字替身，并通过滚动让它在实体、训练图像、机器分类和电子求神之间循环。

必要的中文只保留在 `天／地／人`、`乾／坤`、`圣筊／阴筊／笑筊` 等概念中。

## 打开方式

1. 在 VS Code 中打开 `Jiaobei_Website`。
2. 右键 `index.html` → **Open with Live Server**。
3. 向下滚动观看实体世界到赛博世界的转换。
4. 点击 **START CAMERA** 或 **BEGIN MACHINE DIVINATION** 开始识别。
5. 如需投影，可按 `F` 全屏。

Three.js、STLLoader 和 Teachable Machine 运行库从 jsDelivr 加载，因此首次打开需要联网。STL、实物照片和 Teachable Machine 模型均保存在网站文件夹内。

### 如果摄像头没有打开

- 地址必须是 Live Server 提供的 `http://127.0.0.1:...` 或 `http://localhost:...`，不能直接双击成 `file://`。
- 在 Chrome 地址栏左侧的站点设置中，将 Camera 设为 **Allow**，然后刷新页面。
- macOS **System Settings → Privacy & Security → Camera** 中需要允许 Chrome 使用摄像头。
- 如果提示摄像头正在使用，请关闭 Camo Studio、Zoom、Photo Booth 或其他占用摄像头的软件。
- 成功连接后，Cyber World 段落会出现黑白 live camera 画面；按钮会显示 `CAMERA ON`。

## 滚动结构

1. `Casting the Classifier`：真实 STL 以手绘白、红、黑配色出现。
2. `Physical World / 實體`：三张实物照片分别展示两凸、一凸一平、两平；图片随滚动形成卡片轮。
3. `Threshold`：物体依次变成照片、标签与训练数据。
4. `Cyber World / 電子求神`：筊杯复制成旋转的 3D 图像轮，并显示模型类别与概率。
5. `Result`：识别结果改变两枚 3D 筊杯的朝向。
6. `Reincarnation as Feedback`：物体以数字替身回返，结果重新进入问题。

## 识别映射

| Teachable Machine 类别 | 结果 | 3D 朝向 |
| --- | --- | --- |
| `Waiting` | 等待 | 两枚悬浮 |
| `Yes (1TU 1PING)` | 圣筊 | 一平一凸 |
| `No (2TU)` | 阴筊 | 两凸 |
| `Unresolved (2PING)` | 笑筊 | 两平 |

结果需达到 82% 置信度并连续稳定 8 帧。机器预测不是隐藏的技术步骤，而是作品中新的仪式阈值。

## 控制

- `0`：Waiting
- `1`：圣筊 / Yes
- `2`：阴筊 / No
- `3`：笑筊 / Re-ask
- `F`：全屏
- `START CAMERA`：开关识别

声音功能已全部移除。

## 文件

- `index.html`：六段滚动叙事和主要英文文案。
- `css/styles.css`：滚动布局、图片轮和实体／赛博两种视觉环境。
- `js/scene3d.js`：加载 STL、low-poly 材质、3D 图像轮及结果朝向。
- `js/app.js`：滚动状态、结果文字、键盘和摄像头界面。
- `js/recognition.js`：Teachable Machine 模型、标签映射与稳定检测。
- `js/config.js`：四种结果文案与朝向。
- `assets/`：网站使用的 STL 和经过压缩的三张实物照片。
- `model/`：Teachable Machine 模型、权重与元数据。
- `standalone.html`：旧版独立快照，不包含此次改版。

当前版本已做 JavaScript 语法检查、STL 实际加载、桌面浏览器渲染、滚动段落和结果朝向检查。最终展出前仍需在现场摄像头、灯光、投影比例和电脑性能下测试。
