## 1. 项目初始化

- [x] 1.1 创建项目目录结构（model/、backend/、frontend/）
- [x] 1.2 创建 requirements.txt，包含 torch、torchvision、onnx 依赖
- [x] 1.3 在 backend/ 中初始化 npm 项目，安装 express、cors、onnxruntime-node、sharp 依赖

## 2. CNN 模型开发

- [x] 2.1 在 model/network.py 中定义 CNN 模型类（两层卷积 + 池化 + 全连接，输入 1x28x28，输出 10 类）
- [x] 2.2 在 model/train.py 中实现训练脚本：MNIST 数据加载、训练循环、测试评估、模型保存为 model/mnist_cnn.pth
- [x] 2.3 在 model/export_onnx.py 中实现 ONNX 导出脚本：加载 .pth 权重并导出为 model/mnist_cnn.onnx

## 3. 后端 API 开发

- [x] 3.1 在 backend/app.js 中实现 Express 应用：启动时使用 onnxruntime-node 加载 ONNX 模型，POST /predict 端点接收 Base64 图像并返回预测结果
- [x] 3.2 在 backend/app.js 中实现图像预处理函数：Base64 解码、使用 sharp 进行灰度转换、28x28 缩放、归一化
- [x] 3.3 配置 cors 中间件允许跨域请求

## 4. 前端页面开发

- [x] 4.1 在 frontend/index.html 中创建页面结构：Canvas 画板、识别/清除按钮、结果展示区域
- [x] 4.2 在 frontend/style.css 中实现样式：黑色画板、响应式布局、概率条形图样式
- [x] 4.3 在 frontend/script.js 中实现 Canvas 绑定事件：鼠标绘制、触摸绘制
- [x] 4.4 在 frontend/script.js 中实现识别逻辑：Canvas 转 Base64、调用后端 API、展示预测数字和概率条形图
- [x] 4.5 在 frontend/script.js 中实现清除功能和空画板检测

## 5. 集成与验证

- [x] 5.1 运行模型训练脚本，验证测试集准确率 > 98%
- [x] 5.2 运行 ONNX 导出脚本，生成 .onnx 模型文件
- [x] 5.3 启动 Express 后端服务，使用 curl 或 Postman 测试 /predict 端点
- [ ] 5.4 打开前端页面，端到端测试手写识别完整流程
