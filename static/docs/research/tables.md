
### Table A – high_load

| Method | Latency (ms) | P95 (ms) | Miss (%) | Miss LS (%) | Energy (J/task) | Cost ($/1k) | Cold (%) | Jain |
|---|---|---|---|---|---|---|---|---|
| Random (VM) | 9229 ± 1356 | 39517 | 60.23 ± 1.79 | 66.88 | 4.70 ± 0.05 | 0.0263 | 0.00 | 0.985 |
| Greedy-EFT (VM) | 249 ± 1 | 462 | 4.25 ± 0.19 | 7.01 | 4.83 ± 0.04 | 0.0266 | 0.00 | 1.000 |
| Central GNN-DRL [base] (VM) | 350 ± 2 | 652 | 8.34 ± 0.18 | 13.74 | 4.83 ± 0.03 | 0.0266 | 0.00 | 1.000 |
| MARL-GNN (I1, VM) | 276 ± 2 | 495 | 4.66 ± 0.17 | 7.68 | 4.85 ± 0.04 | 0.0266 | 0.00 | 1.000 |
| MARL-GNN+FL-DP (I1+I2, VM) | 304 ± 2 | 530 | 6.08 ± 0.15 | 10.01 | 4.83 ± 0.03 | 0.0266 | 0.00 | 1.000 |
| Proposed full (I1+I2+I3) | 286 ± 15 | 537 | 5.32 ± 0.38 | 8.72 | 2.81 ± 0.03 | 0.0051 | 1.39 | 0.999 |

### Table A – dynamic

| Method | Latency (ms) | P95 (ms) | Miss (%) | Miss LS (%) | Energy (J/task) | Cost ($/1k) | Cold (%) | Jain |
|---|---|---|---|---|---|---|---|---|
| Random (VM) | 8317 ± 1565 | 38651 | 50.27 ± 4.47 | 57.75 | 5.37 ± 0.07 | 0.0336 | 0.00 | 0.980 |
| Greedy-EFT (VM) | 236 ± 5 | 443 | 3.74 ± 0.44 | 6.12 | 5.48 ± 0.08 | 0.0338 | 0.00 | 0.986 |
| Central GNN-DRL [base] (VM) | 335 ± 10 | 622 | 7.41 ± 0.64 | 12.12 | 5.36 ± 0.07 | 0.0338 | 0.00 | 0.998 |
| MARL-GNN (I1, VM) | 263 ± 4 | 481 | 4.14 ± 0.20 | 6.77 | 5.44 ± 0.08 | 0.0338 | 0.00 | 0.994 |
| MARL-GNN+FL-DP (I1+I2, VM) | 279 ± 6 | 509 | 5.09 ± 0.29 | 8.32 | 5.40 ± 0.07 | 0.0338 | 0.00 | 0.998 |
| Proposed full (I1+I2+I3) | 275 ± 7 | 546 | 5.28 ± 0.55 | 8.62 | 2.88 ± 0.04 | 0.0065 | 1.53 | 0.993 |

### Table A – latency

| Method | Latency (ms) | P95 (ms) | Miss (%) | Miss LS (%) | Energy (J/task) | Cost ($/1k) | Cold (%) | Jain |
|---|---|---|---|---|---|---|---|---|
| Random (VM) | 1146 ± 235 | 5607 | 34.21 ± 2.80 | 38.62 | 5.67 ± 0.06 | 0.0369 | 0.00 | 0.954 |
| Greedy-EFT (VM) | 213 ± 3 | 418 | 3.08 ± 0.23 | 3.75 | 5.45 ± 0.08 | 0.0375 | 0.00 | 0.997 |
| Central GNN-DRL [base] (VM) | 268 ± 3 | 496 | 4.83 ± 0.32 | 5.89 | 5.38 ± 0.08 | 0.0375 | 0.00 | 0.995 |
| MARL-GNN (I1, VM) | 226 ± 2 | 429 | 3.24 ± 0.21 | 3.95 | 5.44 ± 0.08 | 0.0375 | 0.00 | 0.996 |
| MARL-GNN+FL-DP (I1+I2, VM) | 229 ± 3 | 442 | 3.86 ± 0.18 | 4.71 | 5.43 ± 0.08 | 0.0375 | 0.00 | 0.999 |
| Proposed full (I1+I2+I3) | 227 ± 3 | 456 | 3.63 ± 0.21 | 4.41 | 2.60 ± 0.02 | 0.0073 | 1.68 | 0.997 |

### Significance (paired t-test over 5 seeds, Proposed full vs Central [base])

| Scenario | Metric | Base | Proposed | Change | p-value |
|---|---|---|---|---|---|
| high_load | latency_ms | 349.906 | 285.585 | -18.4% | 1.78e-03 |
| high_load | miss_pct | 8.341 | 5.316 | -36.3% | 7.94e-05 |
| high_load | energy_j | 4.829 | 2.807 | -41.9% | 2.00e-08 |
| high_load | cost_per_1k | 0.027 | 0.005 | -80.9% | 6.74e-07 |
| dynamic | latency_ms | 334.898 | 275.288 | -17.8% | 2.77e-04 |
| dynamic | miss_pct | 7.413 | 5.284 | -28.7% | 4.55e-03 |
| dynamic | energy_j | 5.357 | 2.884 | -46.2% | 4.53e-07 |
| dynamic | cost_per_1k | 0.034 | 0.007 | -80.7% | 4.44e-07 |
| latency | latency_ms | 268.234 | 227.391 | -15.2% | 4.66e-05 |
| latency | miss_pct | 4.831 | 3.631 | -24.9% | 4.39e-03 |
| latency | energy_j | 5.379 | 2.595 | -51.7% | 5.30e-07 |
| latency | cost_per_1k | 0.038 | 0.007 | -80.6% | 4.42e-07 |

### Table B – platform ablation

| Policy | Platform | Scenario | Cold (%) | Latency (ms) | Miss (%) | Energy (J) | Cost ($/1k) | Prewarms |
|---|---|---|---|---|---|---|---|---|
| marl_fl_s2 | vm | latency | 0.00 | 229 | 3.86 | 5.43 | 0.0375 | 0 |
| marl_fl_s2 | vm | high_load | 0.00 | 304 | 6.08 | 4.83 | 0.0266 | 0 |
| greedy | vm | latency | 0.00 | 213 | 3.08 | 5.45 | 0.0375 | 0 |
| greedy | vm | high_load | 0.00 | 249 | 4.25 | 4.83 | 0.0266 | 0 |
| marl_fl_s2 | serverless_none | latency | 35.51 | 399 | 18.99 | 3.25 | 0.0029 | 0 |
| marl_fl_s2 | serverless_none | high_load | 34.25 | 430 | 14.49 | 3.24 | 0.0027 | 0 |
| greedy | serverless_none | latency | 32.94 | 358 | 17.31 | 3.88 | 0.0021 | 0 |
| greedy | serverless_none | high_load | 31.55 | 341 | 12.93 | 3.89 | 0.0018 | 0 |
| marl_fl_s2 | serverless_fixed | latency | 0.86 | 257 | 5.70 | 2.94 | 0.0047 | 0 |
| marl_fl_s2 | serverless_fixed | high_load | 0.78 | 290 | 5.15 | 2.93 | 0.0042 | 0 |
| greedy | serverless_fixed | latency | 0.53 | 257 | 6.23 | 3.51 | 0.0027 | 0 |
| greedy | serverless_fixed | high_load | 0.44 | 258 | 5.29 | 3.76 | 0.0018 | 0 |
| marl_fl_s2 | serverless_hist | latency | 0.86 | 257 | 5.68 | 2.95 | 0.0047 | 0 |
| marl_fl_s2 | serverless_hist | high_load | 0.78 | 290 | 5.15 | 2.93 | 0.0042 | 0 |
| greedy | serverless_hist | latency | 0.53 | 257 | 6.23 | 3.51 | 0.0027 | 0 |
| greedy | serverless_hist | high_load | 0.44 | 258 | 5.29 | 3.76 | 0.0018 | 0 |
| marl_fl_s2 | serverless_pred_exec | latency | 0.83 | 256 | 5.68 | 2.92 | 0.0044 | 0 |
| marl_fl_s2 | serverless_pred_exec | high_load | 0.78 | 290 | 5.23 | 2.93 | 0.0042 | 0 |
| greedy | serverless_pred_exec | latency | 0.53 | 257 | 6.23 | 3.51 | 0.0027 | 0 |
| greedy | serverless_pred_exec | high_load | 0.44 | 258 | 5.29 | 3.76 | 0.0018 | 0 |
| marl_fl_s2 | serverless_pred | latency | 1.68 | 227 | 3.63 | 2.60 | 0.0073 | 152 |
| marl_fl_s2 | serverless_pred | high_load | 1.39 | 286 | 5.32 | 2.81 | 0.0051 | 144 |
| greedy | serverless_pred | latency | 0.68 | 207 | 2.88 | 2.69 | 0.0075 | 166 |
| greedy | serverless_pred | high_load | 0.57 | 226 | 3.31 | 2.90 | 0.0055 | 169 |

### Table C – privacy / utility

| Variant | ε (δ=1e-5) | FL rounds | Data leaving nodes | Latency (ms) | Miss (%) | Energy (J) |
|---|---|---|---|---|---|---|
| marl_local | 0 (nothing shared) | - | 0.0 MB none | 237 | 3.42 | 2.83 |
| marl_fl_s0 | ∞ | 29 | 56.4 MB weights | 246 | 3.92 | 2.81 |
| marl_fl_s1 | 6.88 | 27 | 52.5 MB weights | 260 | 4.73 | 2.75 |
| marl_fl_s2 | 2.38 | 27 | 52.5 MB weights | 263 | 4.74 | 2.76 |
| marl_fl_s4 | 1.08 | 27 | 52.5 MB weights | 264 | 4.97 | 2.75 |
| marl_shared | ∞ | - | 110.6 MB raw experience | 243 | 3.91 | 2.80 |

### Table D – scalability

| Method | N | Inference (ms/decision) | Latency (ms) | Miss (%) |
|---|---|---|---|---|
| central | 8 | 0.269 | 278 | 3.91 |
| marl_fl_global | 8 | 0.364 | 226 | 2.83 |
| greedy | 8 | - | 206 | 2.13 |
| central | 16 | 0.284 | 464 | 20.98 |
| marl_fl_global | 16 | 0.342 | 340 | 7.73 |
| greedy | 16 | - | 241 | 3.34 |
| central | 32 | 0.288 | 860 | 9.92 |
| marl_fl_global | 32 | 0.429 | 706 | 2.77 |
| greedy | 32 | - | 252 | 1.37 |
| central | 64 | 0.293 | 4964 | 62.34 |
| marl_fl_global | 64 | 0.486 | 1154 | 39.64 |
| greedy | 64 | - | 260 | 12.65 |

### Table E – decision cost

| N | Central (ms/decision) | Local (ms/decision) | Central CPU load | Local CPU load |
|---|---|---|---|---|
| 8 | 0.259 | 0.254 | 1.2% | 0.15% |
| 16 | 0.249 | 0.237 | 2.4% | 0.14% |
| 32 | 0.267 | 0.264 | 5.1% | 0.16% |
| 64 | 0.345 | 0.224 | 13.3% | 0.13% |
| 128 | 0.459 | 0.223 | 35.3% | 0.13% |
| 256 | 0.686 | 0.344 | 105.4% | 0.21% |

### Table F – new nodes (transfer)

| Model given to every node | N | Scenario | Latency (ms) | Miss (%) |
|---|---|---|---|---|
| Local-only (copy a donor node's model) | 16 | normal | 315 | 5.14 |
| Local-only (copy a donor node's model) | 16 | high_load | 404 | 7.22 |
| Pooled raw data (no privacy) | 16 | normal | 327 | 5.50 |
| Pooled raw data (no privacy) | 16 | high_load | 449 | 7.90 |
| FedAvg global (no DP) | 16 | normal | 305 | 4.97 |
| FedAvg global (no DP) | 16 | high_load | 388 | 6.85 |
| FedAvg + DP global (σ=2, ε=2.38) | 16 | normal | 349 | 8.01 |
| FedAvg + DP global (σ=2, ε=2.38) | 16 | high_load | 465 | 8.71 |
| Local-only (copy a donor node's model) | 32 | normal | 652 | 2.74 |
| Local-only (copy a donor node's model) | 32 | high_load | 1108 | 2.75 |
| Pooled raw data (no privacy) | 32 | normal | 745 | 2.84 |
| Pooled raw data (no privacy) | 32 | high_load | 1306 | 3.37 |
| FedAvg global (no DP) | 32 | normal | 577 | 2.62 |
| FedAvg global (no DP) | 32 | high_load | 1200 | 2.76 |
| FedAvg + DP global (σ=2, ε=2.38) | 32 | normal | 634 | 2.98 |
| FedAvg + DP global (σ=2, ε=2.38) | 32 | high_load | 1330 | 3.48 |