## Why

手写数字识别是深度学习领域的经典入门项目。我们需要构建一个完整的端到端应用，让用户能够在浏览器中手写数字，并实时获得模型的识别结果。该项目将 MNIST 数据集训练的 CNN 模型与可交互的 Web 前端结合，提供直观的深度学习体验。

## What Changes

- 使用 PyTorch 构建并训练一个 CNN 模型，基于 MNIST 数据集实现手写数字（0-9）的高精度分类
- 提供模型训练脚本，支持训练、评估和模型导出
- 构建 Node.js Express REST API 后端，加载 ONNX 格式模型并提供推理接口
- 开发前端交互页面，包含 Canvas 手写画板，用户可直接在浏览器中书写数字
- 前端实时展示识别结果及各数字的置信度概率分布

## Capabilities

### New Capabilities
- `model-training`: CNN 模型定义、MNIST 数据加载、训练流程与模型保存
- `inference-api`: Node.js Express 后端 REST API，接收手写图像数据并返回预测结果
- `web-frontend`: 前端交互页面，包含手写画板、提交识别、结果展示功能

### Modified Capabilities
<!-- 无现有 capabilities 需要修改 -->

## Impact

- 新增 Python 依赖：PyTorch、torchvision（模型训练与 ONNX 导出）
- 新增 Node.js 依赖：express、cors、onnxruntime-node、sharp
- 新增前端文件：HTML/CSS/JavaScript（纯前端，无需构建工具）
- 项目目录结构将包含 model/、backend/、frontend/ 三个主要模块
- MNIST 数据集将在首次训练时自动下载
