"""
AeroTwin - temperature prediction model (Week 1)
================================================

This is a BASIC fully-connected neural network (MLP), NOT a completed
physics-informed neural network (PINN).

    Input  : (X, Y, Z, Time)          4 features, scaled to [0, 1]
    Output : predicted temperature    1 value, scaled to [0, 1]

Architecture: 4 -> 64 -> 64 -> 64 -> 1 with tanh activations.
tanh is chosen because it is smooth and differentiable everywhere,
which we need in Week 2 when we add the physics-informed loss
(the heat-equation residual requires second derivatives of the
network output with respect to the inputs, via autograd).

`physics_residual` is a documented STUB kept so that the Week 2 PINN
loss can be added without restructuring this module.
"""

import torch
import torch.nn as nn


class TemperatureNet(nn.Module):
    """Basic MLP mapping (x, y, z, t) -> temperature (all normalised)."""

    def __init__(self, n_inputs: int = 4, n_hidden: int = 64, n_layers: int = 3):
        super().__init__()
        layers = []
        dim_in = n_inputs
        for _ in range(n_layers):
            layers += [nn.Linear(dim_in, n_hidden), nn.Tanh()]
            dim_in = n_hidden
        layers += [nn.Linear(dim_in, 1)]  # linear output (temperature)
        self.network = nn.Sequential(*layers)

    def forward(self, inputs: torch.Tensor) -> torch.Tensor:
        return self.network(inputs)

    def physics_residual(self, inputs: torch.Tensor, alpha: float = 1.0):
        """
        WEEK 2 STUB - not used in Week 1 training.

        When enabled, this will compute the heat-equation residual

            r = dT/dt - alpha * (d2T/dx2 + d2T/dy2 + d2T/dz2)

        using torch.autograd.grad on the network output with respect to
        the (normalised) inputs, and return mean(r^2) for the PINN loss.
        """
        raise NotImplementedError(
            "Physics-informed loss is planned for Week 2. "
            "The Week 1 model is trained purely on data (MSE) loss."
        )


def count_parameters(model: nn.Module) -> int:
    """Number of trainable parameters (useful sanity check)."""
    return sum(p.numel() for p in model.parameters() if p.requires_grad)
