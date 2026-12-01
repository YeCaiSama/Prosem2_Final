# Jiaobei — 网站完整源码

这就是之前预览的网站，所有界面文案为英文。包含静候、圣筊、阴筊和笑筊四种画面，笑筊可切换八种自然意象。

这是不需要安装依赖的静态网站，没有 npm install、构建步骤、API key 或付费服务。画面由 JavaScript 实时绘制，并已接入文件夹内的 Teachable Machine 图像模型。首次加载识别库需要联网。

## 最快打开方法

1. 解压整个 `Jiaobei_Website.zip`。
2. 在 VS Code 中选择 **File → Open Folder…**，打开解压出来的 `Jiaobei_Website` 文件夹。
3. 要使用摄像头识别，请右键 `index.html` → **Open with Live Server**；仅预览手动画面时也可以双击文件打开。
4. 之后在 VS Code 保存修改，再刷新浏览器即可看到变化。

如果不想带着文件夹预览，可以单独双击 `standalone.html`。它把 HTML、CSS 和 JavaScript 放在同一个文件里，是这一版的独立副本。

## 推荐的编辑方式：Live Server

如果你希望保存后浏览器自动刷新：

1. 在 VS Code 的 Extensions 中安装 **Live Server**（发布者 Ritwick Dey）。
2. 在项目中右键 `index.html` → **Open with Live Server**。
3. 之后都修改分文件版，通过这个页面查看。

也可在 VS Code 终端进入本文件夹后运行：

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

然后打开 `http://localhost:5500`。若电脑没有 Python，请使用 Live Server 或直接打开 HTML。停止服务器时，在该终端按 Ctrl+C。

## 文件分别做什么

| 文件 | 用途 |
| --- | --- |
| `index.html` | 页面结构、按钮与作品说明 |
| `css/styles.css` | 颜色、字体、位置、响应式布局 |
| `js/config.js` | 四个场景的英文标题、提示语及八种意象名称 |
| `js/app.js` | 所有动态画面、键盘、声音、全屏和切换逻辑 |
| `js/recognition.js` | 摄像头、模型加载、类别映射和稳定识别逻辑 |
| `model/` | Teachable Machine 导出的模型、权重和类别信息 |
| `standalone.html` | 不依赖其他文件的完整单文件版本 |
| `README.md` | 英文说明 |
| `README_中文.md` | 本说明 |

**分文件版与单文件版是两份独立副本。** 修改 `config.js`、`app.js` 或 `styles.css` 不会自动同步到 `standalone.html`。日常编辑建议以 `index.html` 为入口。

## 怎么使用

| 操作 | 功能 |
| --- | --- |
| 下方四个按钮 | 切换等待／三种结果 |
| `1` | 圣筊：Affirmation |
| `2` | 阴筊：Refusal |
| `3` | 笑筊：Unresolved |
| `Space` 或 `0` | 回到静候；若焦点停在按钮上，Space 会正常点击该按钮，可用 `0` 直接重置 |
| 左右方向键 | 依次切换场景 |
| `H` 或右上角 Projection | 隐藏控制界面，只保留画面与结果文案 |
| `F` | 进入／退出全屏（浏览器需要允许全屏） |
| `Esc` | 关闭说明；或从 Projection 返回控制界面 |
| 右上角声音按钮 | 开关合成环境音，默认关闭 |
| 右上角 Camera | 开启／关闭摄像头识别，首次开启需允许浏览器访问摄像头 |
| 笑筊画面的 Another image | 换一个自然意象 |

如果快捷键没反应，先在网页背景上点击一下，让网页获得键盘焦点。Projection 模式中，将指针移到页面上方，可以看到 Show controls 返回按钮。

## 修改文案和颜色

打开 `js/config.js`：

- `title`：场景主标题。
- `text`：主标题下方的提示语。
- `en`：英文状态名。
- `cn`：兼容原型保留的字段名；值实际为英文／拼音标签，不是中文界面。
- `elements`：八种自然意象名称，数组顺序对应 `app.js` 的八种动画，请不要只调整名称顺序来切换动画。

打开 `css/styles.css` 修改 `:root` 中的基础颜色；动画内部的颜色也在 `js/app.js` 的 `moon()`、`ring()`、`nature()` 等函数中。

## Teachable Machine 映射

当前模型已连接到网站，类别映射如下：

| 模型类别 | 网站状态 |
| --- | --- |
| `No (2TU)` | 阴筊／`no` |
| `Unresolved (2PING)` | 笑筊／`open` |
| `Yes (1TU 1PING)` | 圣筊／`yes` |
| `Waiting` | 等待／`idle` |

通过 Live Server 或 `http://localhost` 打开页面后，点击右上角 **Camera off** 并允许摄像头权限。识别结果置信度至少达到 82%，并连续稳定 8 帧，网页才会切换画面，以减少瞬间误判。手动按钮和快捷键仍可照常使用。

浏览器通常不允许从 `file://` 页面访问模型或摄像头，所以请不要直接双击 `index.html` 来测试自动识别。识别库从 jsDelivr 加载，首次使用时需要联网；模型本身位于 `model/` 文件夹。

也仍可从其他代码调用已有接口：

拿到实物、训练好模型以后，由识别代码调用已有接口：

```js
window.oracle.setResult('yes');  // 圣筊：一平一凸
window.oracle.setResult('no');   // 阴筊：两凸
window.oracle.setResult('open'); // 笑筊：两平
window.oracle.setResult('idle'); // 等待／没有可用结果
```

也可以发送页面事件：

```js
window.dispatchEvent(new CustomEvent('jiaobei:result', {
  detail: { result: 'yes' }
}));
```

读取当前状态：

```js
window.oracle.getState();
// { state: 'open', variant: 'Mountain' } 等
```

重复输入相同状态会被忽略，避免连续识别时动画不断重启。低于置信度门槛的画面不会触发结果；模型明确识别为 `Waiting` 时才会回到等待画面。

## 关于图像与文化参考

- 保留一平一凸／两凸／两平对应的三个分支。
- 笑筊的八种意象参考八卦相关的天、地、雷、风、水、火、山、泽。
- 影像的颜色、运动和结果之间的对应是作品的艺术转译，不是传统掷筊的判读规则。
- 所有动画为本项目程序绘制；未嵌入博物馆或艺术家作品的图片。

## 验证范围

已做 JavaScript 语法检查、模型类别映射检查、模型文件链接检查、Canvas 渲染检查、场景切换、意象切换、说明弹窗、Projection 切换和本地静态文件链接检查。
尚未在你的具体摄像头、浏览器、手机和投影机上做实物识别测试；如现场光线与训练环境差异较大，可能需要继续调整模型或置信度门槛。
