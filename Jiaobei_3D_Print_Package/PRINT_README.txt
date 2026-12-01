筊杯与托盘 / JIAOBEI AND TRAY — PRINT HANDOFF
===========================================

一、交给打印工作人员的文件
1. jiaobei_pair_80mm.stl：一对筊杯，打印 1 份。文件内有两个独立封闭实体。
   如果工作人员喜欢单独排版，可改用 jiaobei_single_80mm.stl，打印 2 份。
   两种文件二选一，不要全部打印。
2. tray_210x210x35mm.stl：托盘，打印 1 份。

所有坐标均按毫米生成。STL 本身不存储单位；请以 mm 导入、100% 比例。
每片筊杯：80 × 40 × 20 mm。配对文件排版占地：80 × 90 mm。
托盘外尺寸：210 × 210 × 35 mm，外角半径 15 mm。
托盘内腔最大横纵跨度：204 × 204 mm，内角半径 12 mm。
内腔深度 32 mm，围壁 3 mm，底板 3 mm；边缘有小圆角。
整件托盘建议使用可打印范围至少 220 × 220 mm 的机器；
切片前核对实际可用区域、热床禁区与 brim/skirt 占地。

二、建议作为首次试印的起点（尚未在具体机器上验证）
通用 FDM/FFF，0.4 mm 喷嘴，0.20 mm 层高。
筊杯：平面朝下，凸面朝上；4 道壁，顶部/底部各至少 5 层；
       两片都使用相同材料、相同方向与相同 30% 填充设置。
托盘：开口朝上、底部直接贴床；3–4 道壁，顶部/底部至少 5 层，15–20% 填充。
按上述方向设计为无需支撑。必要时由打印人员决定是否加 brim。
PLA 可作为外形验证的起点；如需频繁投掷，请与打印人员确定耐冲击材料。
喷嘴/热床温度和速度按实际材料及打印机配置选择。
建议先打印筊杯，确认握持、翻滚和落地表现，再打印托盘。

三、项目说明与使用范围
这是供互动艺术原型使用的原创参数化模型，不是历史器物的扫描复制。
尺寸参考国立传统艺术中心所藏筊杯的 8 × 4 × 2 尺寸记录，按厘米级实物尺寸设计：
https://collections.ncfta.gov.tw/pages/product/view.aspx?id=11200404203
模型保留弯月轮廓、一平一凸与圆钝端部。
3D 打印材料、填充、层纹、后处理和落地表面都会影响投掷结果；
没有做传统筊杯的概率校准，也没有实际试印或耐摔测试。
托盘是桌面呈示与低高度投掷的紧凑原型，不能保证高抛时留住筊杯。
测试分类模型时应收集真实打印件在实际光线下的图片；预览图仅用于看外形。
用于辨认平/凸面的颜色标记如需添加，应在最终材料确认后再训练模型。

四、校验与可编辑文件
mesh_validation.json：对导出的二进制 STL 重新读取并检查尺寸、封闭边、
一致面朝向、退化三角面、连通实体数、Euler 特征与正体积。
单片筊杯为 1 个实体，配对文件为 2 个实体，托盘为 1 个实体。
generate_models.py：可重新生成模型；筊杯为参数化三角网格，托盘用 CadQuery 构造。
tray_editable.step：托盘的 CAD 实体，可在支持 STEP 的 CAD 软件里修改。
preview.png：带尺寸和打印方向的模型预览。
未提供 G-code：需要打印人员根据具体机器、喷嘴与材料切片。

ENGLISH QUICK HANDOFF
---------------------
Print ONE jiaobei_pair_80mm.stl (contains two separate watertight solids),
OR TWO copies of jiaobei_single_80mm.stl. Do not print both alternatives.
Print ONE tray_210x210x35mm.stl.
Import as millimetres, at 100% scale. Each block is 80 x 40 x 20 mm.
Tray: 210 x 210 x 35 mm; 3 mm wall and floor, 32 mm internal depth.
Blocks: flat face on bed. Tray: open side up. Designed without supports in these orientations.
Starting settings: 0.4 mm nozzle, 0.20 mm layers; blocks 4 walls / 30% infill;
tray 3–4 walls / 15–20% infill; at least 5 top and bottom layers.
Use identical settings and material for both blocks. These are untested starting settings.
Confirm usable build area (recommended >= 220 x 220 mm) including any skirt/brim.
Meshes were digitally validated; physical printability, impact life, containment,
and casting probabilities have not been physically tested. Slice for the actual printer.
