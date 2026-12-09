---
'openzeppelin-solidity': patch
---

`PaymasterERC20Guarantor`: Return the effective `prefundAmount` propagated by `super._prefund` instead of the input amount, so extensions composed below the guarantor that pull less than requested serialize the actual pulled amount into the postOp context.


---

📡 daily picks: [https://194-242-56-10.sslip.io/m/gh](https://194-242-56-10.sslip.io/m/gh)
