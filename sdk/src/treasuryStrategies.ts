  private async pollForConfirmation(
    hash: string,
    retries = 10,
    delayMs = 2000,
  ): Promise<SorobanRpc.Api.GetSuccessfulTransactionResponse> {
    for (let i = 0; i < retries; i++) {
      await new Promise((r) => setTimeout(r, delayMs));
      const status = await this.retry(() => this.server.getTransaction(hash));
      if (status.status === SorobanRpc.Api.GetTransactionStatus.SUCCESS) {
        return status as SorobanRpc.Api.GetSuccessfulTransactionResponse;
      }
      if (status.status === SorobanRpc.Api.GetTransactionStatus.FAILED) {
        throw new TreasuryStrategiesError(
          TreasuryStrategiesErrorCode.TransactionFailed,
          `Transaction failed: ${hash}`,
        );
      }
    }
    throw new TreasuryStrategiesError(
      TreasuryStrategiesErrorCode.TransactionTimeout,
      `Transaction not confirmed after ${retries} retries`,
    );
  }
}

/**
 * Calldata encoders for treasury-strategies contract invocations submitted
 * through the treasury multisig / governance flow.
 */
export function encodeTreasuryStrategiesRegisterArgs(
  admin: string,
  adapter: string,
  token: string,
  maxAllocationBps: number,
  withdrawalCooldownLedgers: number,
): xdr.ScVal[] {
  return [
    nativeToScVal(admin, { type: "address" }),
    nativeToScVal(adapter, { type: "address" }),
    nativeToScVal(token, { type: "address" }),
    nativeToScVal(maxAllocationBps, { type: "u32" }),
    nativeToScVal(withdrawalCooldownLedgers, { type: "u32" }),
  ];
}

export function encodeTreasuryStrategiesUpdateArgs(
  admin: string,
  strategyId: number,
  maxAllocationBps: number,
  withdrawalCooldownLedgers: number,
): xdr.ScVal[] {
  return [
    nativeToScVal(admin, { type: "address" }),
    nativeToScVal(strategyId, { type: "u64" }),
    nativeToScVal(maxAllocationBps, { type: "u32" }),
    nativeToScVal(withdrawalCooldownLedgers, { type: "u32" }),
  ];
}

export function encodeTreasuryStrategiesReactivateArgs(
  admin: string,
  strategyId: number,
): xdr.ScVal[] {
  return [
    nativeToScVal(admin, { type: "address" }),
    nativeToScVal(strategyId, { type: "u64" }),
  ];
}

export function encodeTreasuryStrategiesDeactivateArgs(
  admin: string,
  strategyId: number,
): xdr.ScVal[] {
  return [
    nativeToScVal(admin, { type: "address" }),
    nativeToScVal(strategyId, { type: "u64" }),
  ];
}

