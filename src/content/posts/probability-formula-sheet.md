---
title: 概率论公式速查
published: 2026-12-18
description: '从条件概率、常见分布到大数定律与中心极限定理，汇总一维与二维随机变量、期望、方差及相关系数的常用公式。'
image: ''
tags: [概率论, 速查]
category: '课程笔记'
draft: false
lang: ''
pinWeight: 2
---

## 一、事件与概率

### 1. 条件概率

$$
P(A\mid B) = \frac{P(AB)}{P(B)}
$$

$$
P(AB) = P(A\mid B)P(B)
$$

### 2. 独立性

$$
P(AB) = P(A)P(B)
$$

### 3. 全概率公式

设 $$B_1,\ldots,B_n$$ 为完备事件组。

$$
P(A) = \sum_{i = 1}^{n}P(B_i)P(A\mid B_i)
$$

### 4. 贝叶斯公式

$$
P(B_i\mid A) = \frac{P(B_i)P(A\mid B_i)} {\displaystyle\sum_{j = 1}^{n}P(B_j)P(A\mid B_j)}
$$

---

## 二、一维随机变量

### 1. 分布函数

$$
F(x) = P(X\leq x)
$$

$$
P(a<X\leq b) = F(b)-F(a)
$$

### 2. 概率密度

$$
f(x)\geq 0
$$

$$
\int_{-\infty}^{+\infty}f(x)\,\mathrm dx = 1
$$

$$
F(x) = \int_{-\infty}^{x}f(t)\,\mathrm dt
$$

在 $$f$$ 的连续点处：

$$
f(x) = F'(x)
$$

$$
P(a<X<b) = \int_a^b f(x)\,\mathrm dx
$$

连续型随机变量满足 $$P(X=a)=0$$。

### 3. 离散型分布

#### ① 0-1 分布

$$
P(X = 1) = p
$$

$$
P(X = 0) = 1-p
$$

#### ② 二项分布　$$X\sim B(n,p)$$

$$
P(X = k) = \binom nk p^k(1-p)^{n-k},\quad k = 0,1,\ldots,n
$$

**至少发生一次**

$$
P(X\geq1) = 1-(1-p)^n
$$

#### ③ 泊松分布　$$X\sim P(\lambda)$$

$$
P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!},\quad k = 0,1,2,\ldots
$$

当 $$n$$ 很大、$$p$$ 很小时：

$$
B(n,p)\approx P(np)
$$

### 4. 连续型分布

#### ① 均匀分布　$$X\sim U(a,b)$$

$$
f(x)=
\begin{cases}
\dfrac1{b-a},&a<x<b\\
0,&\text{else}
\end{cases}
$$

#### ② 指数分布　$$X\sim \operatorname{Exp}(\lambda)$$

$$
f(x)=
\begin{cases}
\lambda e^{-\lambda x},&x>0\\
0,&x\leq0
\end{cases}
$$

$$
F(x)=
\begin{cases}
1-e^{-\lambda x},&x\geq0\\
0,&x<0
\end{cases}
$$

**无记忆性**

$$
P(X>s+t\mid X>s) = P(X>t)
$$

#### ③ 正态分布　$$X\sim N(\mu,\sigma^2)$$

$$
f(x) = \frac1{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}
$$

**标准化**

$$
Z = \frac{X-\mu}{\sigma}\sim N(0,1)
$$

$$
P(X\leq x) = \Phi\left(\frac{x-\mu}{\sigma}\right)
$$

$$
\Phi(-x) = 1-\Phi(x)
$$

---

## 三、二维随机变量

### 1. 联合分布函数

$$
F(x,y) = P(X\leq x,Y\leq y)
$$

$$
F(x,y) = \int_{-\infty}^{x} \int_{-\infty}^{y}f(u,v)\,\mathrm dv\,\mathrm du
$$

### 2. 边缘分布

**连续型**

$$
f_X(x) = \int_{-\infty}^{+\infty} f(x,y)\,\mathrm dy
$$

$$
f_Y(y) = \int_{-\infty}^{+\infty} f(x,y)\,\mathrm dx
$$

### 3. 条件分布

**离散型**

$$
P(X = x_i\mid Y = y_j) = \frac{p_{ij}}{P(Y = y_j)}
$$

**连续型**

$$
f_{X\mid Y}(x\mid y) = \frac{f(x,y)}{f_Y(y)}
$$

$$
f_{Y\mid X}(y\mid x) = \frac{f(x,y)}{f_X(x)}
$$

### 4. 独立性

$$
f(x,y) = f_X(x)f_Y(y)
$$

---

## 四、数学期望与方差

### 1. 数学期望

**连续型**

$$
E(X) = \int_{-\infty}^{+\infty}xf(x)\,\mathrm dx
$$

### 2. 期望的性质

$$
E(aX+bY) = aE(X)+bE(Y)
$$

若 $$X,Y$$ 独立：

$$
E(XY) = E(X)E(Y)
$$

### 3. 方差

$$
D(X) = E\left[(X-E(X))^2\right]
$$

$$
\boxed{D(X) = E(X^2)-[E(X)]^2}
$$

$$
D(aX+b) = a^2D(X)
$$

$$
\begin{aligned}
D(aX+bY)={}&a^2D(X)+b^2D(Y)\\
&+2ab\operatorname{Cov}(X,Y)
\end{aligned}
$$

若 $$X,Y$$ 独立：

$$
D(X\pm Y) = D(X)+D(Y)
$$

### 4. 常见分布的期望与方差

| 分布     |  0-1 分布  | 二项分布<br>$$B(n,p)$$ | 泊松分布<br>$$P(\lambda)$$ | 均匀分布<br>$$U(a,b)$$  | 指数分布<br>$$\operatorname{Exp}(\lambda)$$ | 正态分布<br>$$N(\mu,\sigma^2)$$ |
| :------- | :--------: | :--------------------: | :------------------------: | :---------------------: | :-----------------------------------------: | :-----------------------------: |
| $$E(X)$$ |   $$p$$    |         $$np$$         |        $$\lambda$$         |   $$\dfrac{a+b}{2}$$    |             $$\dfrac1\lambda$$              |             $$\mu$$             |
| $$D(X)$$ | $$p(1-p)$$ |      $$np(1-p)$$       |        $$\lambda$$         | $$\dfrac{(b-a)^2}{12}$$ |           $$\dfrac1{\lambda^2}$$            |          $$\sigma^2$$           |

---

## 五、协方差与相关系数

### 1. 协方差

$$
\operatorname{Cov}(X,Y) = E[(X-E(X))(Y-E(Y))]
$$

$$
\boxed{\operatorname{Cov}(X,Y) = E(XY)-E(X)E(Y)}
$$

### 2. 相关系数

$$
\rho_{XY} = \frac{\operatorname{Cov}(X,Y)} {\sqrt{D(X)D(Y)}} \in [-1,1]
$$

- $$\rho>0$$ 时，正相关。
- $$\rho<0$$ 时，负相关。
- $$\rho=0$$ 时，不相关。
- $$\lvert\rho\rvert=1$$ 时，完全线性相关。

$$
\text{独立} \Longrightarrow \text{不相关}
$$

$$
\text{不相关} \not\Longrightarrow \text{独立}
$$

### 3. 矩

$$k$$ 阶原点矩：

$$
\mu_k = E(X^k)
$$

$$k$$ 阶中心矩：

$$
\nu_k = E[(X-E(X))^k]
$$

**补充**

$$
\mu_1 = E(X),\qquad \nu_1 = 0,\qquad \nu_2 = D(X)
$$

### 4. 协方差矩阵

$$
\Sigma=
\begin{pmatrix}
D(X)&\operatorname{Cov}(X,Y)\\
\operatorname{Cov}(X,Y)&D(Y)
\end{pmatrix}
$$

---

## 六、大数定律与中心极限定理

### 1. 切比雪夫不等式

设 $$E(X)=\mu,\ D(X)=\sigma^2$$，对任意 $$\varepsilon>0$$：

$$
P(|X-\mu|\geq\varepsilon) \leq\frac{\sigma^2}{\varepsilon^2}
$$

### 2. 大数定律

设 $$X_1,\ldots,X_n$$ 独立同分布，且

$$
E(X_i) = \mu,\qquad D(X_i) = \sigma^2<\infty
$$

$$
\overline X_n = \frac1n\sum_{i = 1}^{n}X_i
$$

则对任意 $$\varepsilon>0$$：

$$
\lim_{n\to\infty} P(|\overline X_n-\mu|<\varepsilon) = 1
$$

### 3. 中心极限定理

设 $$X_i$$ 独立同分布，且

$$
E(X_i) = \mu,\qquad 0<D(X_i) = \sigma^2<\infty
$$

当 $$n$$ 充分大时：

**样本均值**

$$
\boxed{\overline X_n\approx N\left(\mu,\frac{\sigma^2}{n}\right)}
$$

**随机变量之和**

$$
S_n = \sum_{i = 1}^{n}X_i
$$

$$
\boxed{S_n\approx N(n\mu,n\sigma^2)}
$$
