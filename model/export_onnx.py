import torch
from network import MNISTNet

MODEL_PATH = "mnist_cnn.pth"
ONNX_PATH = "mnist_cnn.onnx"


def main():
    model = MNISTNet()
    model.load_state_dict(torch.load(MODEL_PATH, map_location="cpu", weights_only=True))
    model.eval()

    dummy_input = torch.randn(1, 1, 28, 28)

    torch.onnx.export(
        model,
        dummy_input,
        ONNX_PATH,
        input_names=["input"],
        output_names=["output"],
        dynamic_axes={"input": {0: "batch"}, "output": {0: "batch"}},
        opset_version=13,
    )
    print(f"ONNX model exported to {ONNX_PATH}")


if __name__ == "__main__":
    main()
