# 附录 A　公式清单

按 A 到 F 的顺序排列，每条括号内是最容易错的地方。

**入样概率**：单阶段 $\pi=n/N$；分层 $\pi_h=n_h/N_h$；两阶段 $\pi=\pi_1\pi_2$；PPS 放回 $p_i=M_i/M_0$；πPS 不放回 $\pi_i=nM_i/M_0$（须 $\le1$）。〔两阶段连乘；分清每次抽取概率与总入样概率〕

**权数**：$d_i=1/\pi_i$；$\pi$ 处处相等即自加权；最终权数是设计权、无回答调整、校准因子三者连乘。〔权数与 $\pi$ 互逆；别把回答率当权数〕

**点估计**：$\hat{Y}=\sum y_i/\pi_i$，$\bar{y}=\hat{Y}/N$；比例把 $y$ 取 0 或 1。〔先一般式再类型式；别漏尺度因子 $N$ 或 $M_0$〕

**简单随机**：$\hat{V}=(1-f)\frac{s^2}{n}$，$V(N\bar{y})=N^2\hat{V}$，$V(p)=(1-f)\frac{pq}{n-1}$。〔总值方差乘 $N^2$〕

**分层点估计与方差**：$\bar{y}_{st}=\sum W_h\bar{y}_h$，$\hat{V}=\sum W_h^2(1-f_h)\frac{s_h^2}{n_h}$。〔层权用总体值，不用样本比例〕

**三种分配**：比例 $n_h=n\frac{N_h}{N}$；内曼 $n_h=n\frac{W_hS_h}{\sum W_hS_h}$；费用最优 $n_h\propto\frac{W_hS_h}{\sqrt{C_h}}$，定额时 $n_h=C\frac{W_hS_h/\sqrt{C_h}}{\sum W_hS_h\sqrt{C_h}}$。〔内曼看 $S_h$ 不看 $N_h$；费用相同时退化为内曼〕

**整群**：$\bar{y}=\frac{1}{n}\sum\bar{y}_i$，$\hat{V}=(1-f)\frac{s_b^2}{n}$；不等规模用 $\frac{\sum y_i}{\sum m_i}$。〔分子是群间方差〕

**群内相关与 deff**：$S_b^2=\frac{S^2[1+(M-1)\rho]}{M}$，$deff=1+(M-1)\rho$。〔$\rho$ 高时加户数无效〕

**系统**：$k=N/n$，$\pi=1/k$，$\hat{V}\approx\frac{1-f}{n}S^2[1+(n-1)\rho_w]$。〔排列有周期时近似式失效〕

**两阶段**：$\hat{V}=V_1+V_2=\frac{1-f_1}{n}s_1^2+\frac{f_1(1-f_2)}{nm}s_2^2$。〔两块分开写，别合并一个 $f$；估计式第二项带 $f_1$，理论方差式不带〕

**PPS 放回**：$\hat{Y}=\frac{M_0}{n}\sum\bar{y}_i$，$z_i=M_0\bar{y}_i$，$\hat{V}=\frac{\sum(z_i-\hat{Y})^2}{n(n-1)}$。〔放回不做有限总体校正〕

**πPS 不放回**：$\hat{Y}=\sum y_i/\pi_i$，$V=\sum\sum\frac{(\pi_{ij}-\pi_i\pi_j)y_iy_j}{\pi_i\pi_j}$。〔$\pi_i$ 不得超过 1〕

**比率与回归**：$\bar{y}_R=\frac{\bar{y}}{\bar{x}}\bar{X}$，$\hat{V}_R\approx\frac{1-f}{n}(s_y^2-2Rs_{yx}+R^2s_x^2)$；$\bar{y}_{lr}=\bar{y}+b(\bar{X}-\bar{x})$，$\hat{V}_{lr}\approx\frac{1-f}{n}s_y^2(1-r^2)$。〔必须线性化；$s_{yx}=rs_ys_x$ 不能漏〕

**二重抽样**：$\bar{y}_{dst}=\sum\hat{W}_h\bar{y}_h$，$\hat{W}_h=n_{1h}/n_1$；$\hat{V}\approx\sum\hat{W}_h^2(1-f_{2h})\frac{s_h^2}{n_{2h}}+\sum(\bar{y}_h-\bar{y}_{dst})^2\hat{V}(\hat{W}_h)$。〔层权是估计值；第二项方向固定为低估〕

**区间与检验**：$\bar{y}\pm z\,se$，$z=\frac{\hat{\theta}-\theta_0}{se}$；$p$ 接近 0 或 1 时用 logit 变换。〔区间与检验用同一个 $se$〕

**样本量**：$n_0=\frac{z^2S^2}{d^2}$，$n=\frac{n_0}{1+n_0/N}$（超 5% 时），$n_{eff}=\frac{n}{deff}$；分层把 $S^2$ 换成 $\sum W_hS_h^2$ 或 $(\sum W_hS_h)^2$。〔相对误差先乘均值〕

**设计效应**：$deff=\frac{V(\text{设计})}{V(\text{同样本量 SRS})}$，$n_{eff}=n/deff$；分层比例 $1-B^2/S^2$，分层内曼 $(\sum W_hS_h)^2/S^2$。〔与放回比时乘 $(1-f)$；不同口径不能相除〕

**权数效应**：$deff_w=1+CV^2(d)$，$CV(d)=s_d/\bar{d}$。〔$CV=1$ 方差翻倍〕

**费用与精度**：$V\propto\frac{deff\cdot c}{C}$，方案比较看 $deff\times c$。〔deff 小不等于省钱〕
