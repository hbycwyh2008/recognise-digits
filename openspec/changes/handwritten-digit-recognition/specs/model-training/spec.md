## ADDED Requirements

### Requirement: CNN 模型定义
系统 SHALL 定义一个 CNN 模型，包含至少两层卷积层、池化层和全连接层，输入为 28x28 灰度图像，输出为 10 个类别的概率分布。

#### Scenario: 模型结构验证
- **WHEN** 创建模型实例并输入形状为 (batch, 1, 28, 28) 的张量
- **THEN** 输出形状为 (batch, 10) 的概率分布张量

### Requirement: MNIST 数据加载
系统 SHALL 使用 torchvision 加载 MNIST 训练集和测试集，并对数据进行标准归一化处理。

#### Scenario: 数据集加载成功
- **WHEN** 运行数据加载模块
- **THEN** 训练集包含 60000 张图像，测试集包含 10000 张图像，每张图像为 28x28 灰度图

### Requirement: 模型训练流程
系统 SHALL 提供训练脚本，支持指定 epoch 数进行训练，训练过程中输出损失和准确率信息。

#### Scenario: 训练完成并达到目标准确率
- **WHEN** 使用默认参数训练模型
- **THEN** 模型在测试集上的准确率 SHALL 大于 98%

### Requirement: 模型保存与加载
系统 SHALL 将训练好的模型权重保存为 .pth 文件，并支持从文件加载模型权重。

#### Scenario: 模型保存
- **WHEN** 训练完成后执行保存操作
- **THEN** 在指定路径生成 .pth 模型文件

#### Scenario: 模型加载
- **WHEN** 从 .pth 文件加载模型权重
- **THEN** 加载后的模型预测结果与保存前一致

### Requirement: ONNX 模型导出
系统 SHALL 提供导出脚本，将训练好的 PyTorch 模型转换为 ONNX 格式，供 Node.js 后端加载使用。

#### Scenario: 导出 ONNX 模型
- **WHEN** 运行 ONNX 导出脚本并指定已训练的 .pth 模型文件
- **THEN** 在指定路径生成 .onnx 模型文件，输入输出维度与原 PyTorch 模型一致
