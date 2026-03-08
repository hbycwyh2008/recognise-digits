## ADDED Requirements

### Requirement: 推理 API 端点
系统 SHALL 提供 POST /predict 端点，接收 Base64 编码的 PNG 图像数据，返回预测的数字及各类别的概率分布。

#### Scenario: 成功识别手写数字
- **WHEN** 客户端发送包含 Base64 编码手写数字图像的 POST 请求到 /predict
- **THEN** 服务器返回 JSON 响应，包含 predicted_digit（整数 0-9）和 probabilities（长度为 10 的概率数组）

#### Scenario: 无效图像数据
- **WHEN** 客户端发送无效或空的图像数据到 /predict
- **THEN** 服务器返回 400 状态码和错误信息

### Requirement: 图像预处理
系统 SHALL 对接收到的图像进行预处理：转为灰度图、调整大小为 28x28、归一化，使其匹配 MNIST 数据分布。

#### Scenario: Canvas 图像预处理
- **WHEN** 接收到来自前端 Canvas 的 Base64 PNG 图像
- **THEN** 图像被转换为 28x28 灰度图像，像素值归一化到与 MNIST 一致的范围

### Requirement: CORS 支持
系统 SHALL 启用 CORS，允许前端页面从不同端口访问 API。

#### Scenario: 跨域请求成功
- **WHEN** 前端从不同端口发起请求到后端 API
- **THEN** 请求成功完成，不出现 CORS 错误

### Requirement: 模型加载
系统 SHALL 在启动时使用 onnxruntime-node 加载预训练的 .onnx 模型文件，若模型文件不存在则报错退出。

#### Scenario: 启动时模型加载成功
- **WHEN** Express 后端服务启动且 ONNX 模型文件存在
- **THEN** 模型成功加载到 ONNX Runtime 会话，API 可以处理请求

#### Scenario: 模型文件缺失
- **WHEN** Express 后端服务启动但 ONNX 模型文件不存在
- **THEN** 服务输出错误信息并退出
