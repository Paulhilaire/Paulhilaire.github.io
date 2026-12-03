*How must space and time coordinates be related if all inertial observers measure light in vacuum at the same speed?*

```table-of-contents
```

## Roadmap and learning objectives

We begin with clock synchronization and simultaneity, derive the one-dimensional Lorentz transformation, and then use it to study simultaneity, time dilation, length contraction, and velocity addition. We finish with a moving-medium application: Fizeau's experiment.

By the end of the lecture, you should be able to:
- derive the one-dimensional Lorentz transformation from light-cone preservation, the motion of the frame origins, and the relativity principle,
- transform the coordinates of two events and determine whether they are simultaneous in another frame,
- distinguish proper time from coordinate time and apply the time-dilation relation,
- use relativistic velocity addition to transform a particle's velocity.

## From Galilean transformations to the problem

Consider two inertial frames $S$ and $S'$, where $S'$ moves at constant speed $\text{v}$ along $+x$ relative to $S$. Galilean coordinates are

$$
x'=x-\text{v}t,\qquad t'=t.
$$

They imply the velocity rule $v'=v-\text{v}$. A right-moving light ray with $v=c$ would therefore have speed $c'= c-\text{v}$ in $S'$. But Maxwell's vacuum wave equation predicts the same light speed $c$ in every inertial frame. The Galilean transformation cannot preserve both this prediction and the relativity principle.

Special relativity keeps the relativity principle and the vacuum light-speed postulate, and replaces universal time with a transformation that mixes space and time:

1. **Relativity principle:** the laws of physics have the same form in every inertial frame.
2. **Vacuum light-speed postulate:** every inertial observer measures light in vacuum to propagate at speed $c$, independently of the motion of the source.

The relativity principle says that physical laws have the same form in all inertial frames.
But what is important is that it does **not** say observers must assign identical coordinates, durations, lengths, or velocities to every situation. Those coordinate values are related by the transformation between frames.

As in Galilean relativity, any frame moving at constant speed relative to an inertial frame is also inertial. However, to preserve the same measured light speed for all inertial observers, we will need to modify how space and time coordinates transform.

Unless stated otherwise, use the standard configuration: the origins coincide at $t=t'=0$, the axes are parallel, and $S'$ moves at speed $+\text{v}$ relative to $S$. Unprimed coordinates refer to $S$, and primed coordinates refer to $S'$. Assume $|\text{v}|<c$ and write $\beta=\text{v}/c$. Sometimes, we will use the speed of light to express time in distance units by considering $ct$ instead of $t$ alone.


In the previous lecture, we saw that Galilean relativity is incompatible with a constant speed of light. We therefore need to determine which transformations preserve the constancy of light speed. To do so, we first need a clear way to define time.

## Time, synchronization, and the lightning thought experiment

**Definition: Event**

An **event** is a particular occurrence at a definite place and time. Its time coordinate $t$ is not the same thing as a **duration** $\Delta t=t_2-t_1$ between two events. A duration is meaningful only after the two events have been specified.


Therefore, in a given frame, an event $P$ is specified by its time and spatial position. Denote its coordinates in frame $S$ by $\Phi_S(P) = (ct, x, y, z) = (ct, \vec r)$, and its coordinates in frame $S'$ by $\Phi_{S'}(P) = (ct', x', y', z') = (ct', \vec r')$. For two events $P_1$ and $P_2$, define
$$\Phi_S(P_1) - \Phi_S(P_2) = (c(t_1-t_2), \vec r_1 - \vec r_2) = (c\Delta t, \Delta \vec r).$$
The events are spatially separated if $\Delta \vec r \neq \vec 0$ and temporally separated if $\Delta t \neq 0$. These quantities depend on the reference frame $S$ and may differ in another frame $S'$. The following discussion illustrates this dependence.




For simplicity, we will consider only one spatial dimension, $x$, so that we can draw space and time on a single graph. The vertical axis represents time in distance units, $ct$, and the horizontal axis represents the spatial coordinate $x$ in a given frame. An event is therefore represented by $\Phi(P) = (ct, x)$.


![](figures/events.png)

According to the **vacuum light-speed postulate**, light propagates at speed $c$. A ray emitted to the right (or left) from the spacetime event $P_0$, with $\Phi(P_0)=(ct_0, x_0)$, is represented by $ct = ct_0 + (x - x_0)$ (or $ct = ct_0 - (x - x_0)$), for $t \geq t_0$. More generally, light propagates along straight lines with slopes $\pm 1$ when time is plotted as $ct$ against $x$.


We can also represent the trajectory $O'_t$ of the origin of inertial frame $S'$. This origin moves to the right at constant speed $\text{v}<c$, so its trajectory is a straight line with slope $1/\beta$ in a plot of $ct$ against $x$.


![](figures/trajectory_0p.png)

Similarly, we can also represent $O_t$ the $S$ frame's origin's trajectory in the $S'$ frame: $\Phi_{S'}(O_t)$.

![](figures/trajectory_O.png)



### Time synchronization


A clock physically located at the same physical place where an event occurred gives a local time reading. To compare times at distant places, a frame needs a network of clocks at rest in that frame and a synchronization procedure. One operational test uses a receiver halfway between two locations at rest in the frame. If light signals emitted at those locations reach the receiver together, the emission events are assigned the same time in that frame. Equal distances and the same light speed in each direction justify the assignment.


Note that this is an operational definition of clock synchronization, which relies on the constant speed of light and a definition of a reference frame.

Let's express this mathematically. Consider two light-emission events, $A$ and $B$, with coordinates $\Phi_S(A) = (ct_A, x_A)$ and $\Phi_S(B) = (ct_B, x_B)$. To determine whether $t_A=t_B$, place an observer at the midpoint $x_M = (x_A+x_B)/2$. If this observer receives light from both events at the same time $t_M$, then $t_A=t_B$.

![](figures/synchronization.png)

We can also consider the case shown in green, where the observer at $x_M$ receives light from an event $B'$ at time $t_{B'M}$ *before* receiving light from an event $A'$ (with $x_{A'}=x_A$ and $x_{B'}=x_B$). In that case, $B'$ occurred before $A'$: $t_{B'}<t_{A'}$.

This procedure tests simultaneity within frame $S$. We will see that simultaneity must be reconsidered when comparing multiple frames.


### Platform-frame picture


![](figures/train_platform.png)
Suppose lightning strikes at the two ends of a platform (events $A$ and $B$) while a train moves rapidly to the right. Let $A$ be the strike at the left end and $B$ the strike at the right end, as shown in the figures. We consider two observers, one on the platform and one on the train. In the platform frame, the two strikes occur at the same time, $t=0$, and both observers are initially at the midpoint $x_M=(x_A+x_B)/2$ in $S$.

![](figures/result_train_platform.png)

The stationary midpoint observer receives both signals together, so the strikes are simultaneous according to the platform's synchronized clocks. This follows from the synchronization procedure described above. Thus, $t_A=t_B$ in frame $S$:
$\Phi_S(A) - \Phi_S(B) = (0, x_A - x_B)$.

However, the observer on the train moves toward the light from the right-hand strike, $B$, and away from the light from the left-hand strike, $A$. The right-hand flash therefore reaches the passenger first. The observer does not receive the two flashes simultaneously; rather, the flash from $B$ arrives before the flash from $A$. The transformed event coordinates satisfy $\Phi_{S'}(A)-\Phi_{S'}(B)=(c(t'_A-t'_B),x'_A-x'_B)$, with $t'_A-t'_B>0$.

Thus, simultaneity depends on the reference frame, and special relativity does not use a universal, absolute time. The time coordinate depends on the frame.

Our goal is now to understand how space and time coordinates change under boosts between inertial frames. We will derive the transformation that maps the coordinates of an event from $\Phi_S(P)$ to $\Phi_{S'}(P)$.

## Homogeneity and linearity

Consider a general transformation between frames $S$ and $S'$:
$$x' = f(x,ct), \qquad ct' = g(x,ct),$$
with $f$ and $g$ arbitrary functions.
In compact form, write
$$X=\begin{pmatrix}ct\\x\end{pmatrix},\qquad X'=\begin{pmatrix}ct'\\x'\end{pmatrix}=T(X).$$
We want to show that these transformations are linear (or, more generally, affine if $\Phi_S(O'_0)\neq(0,0)$).

First, the relativity principle requires these transformations to be reversible, so $T$ must be invertible.

![[translation.png]]

Let $M$ be an arbitrary event, with $\Phi_S(M)=X$ and $\Phi_{S'}(M)=X'$. Let $A=(ct_A,x_A)$ be an arbitrary spacetime translation, and denote by $M_A$ the shifted event with $\Phi_S(M_A)=X+A$. Then $\Phi_{S'}(M_A)=T(X+A)=X'_A$.


The laws of physics are invariant under translations in time and space. This is the **homogeneity of spacetime**.

Therefore, $X'_A-X'=T(X+A)-T(X)=F(A)$ depends only on $A$.
For $X=0$, we have $T(A)-T(0)=F(A)$, so
$$T(X+A)=T(X)+(T(A)-T(0)).$$
Define $G(X)=T(X)-T(0)$. Then
$$G(X+A)=T(X+A)-T(0)=(T(X)-T(0))+(T(A)-T(0))=G(X)+G(A).$$
Thus, the transformation $G$ is additive.

If we also assume that $T$, and therefore $G$, is continuous, additivity is sufficient to imply that $G$ is linear (see the appendix for details):
$$G(\lambda X+\beta Y)=\lambda G(X)+\beta G(Y),$$
which makes $T$ affine. Thus,
$$T(X)=MX+b,$$
where $M$ is an invertible matrix and $b$ is a vector. If the origins of the two frames coincide at $t=t'=0$, then $T(0)=0$, so $b=0$ and $T$ is linear. We will assume this in the next section.


## Deriving the one-spatial-dimensional Lorentz transformation

Work first along the $x$ axis. Assume a linear transformation and that the origins coincide at $t=t'=0$. The transformation from frame $S$ to frame $S'$ is then
$$X'=T(X)=MX,$$
where $M$ is an invertible $2\times2$ matrix, and $X=(ct,x)^T$, $X'=(ct',x')^T$.


We will derive the transformation $X'=M(X)$ by imposing the following constraints on the map from $S$ to $S'$:
- it must satisfy the special-relativity postulates, namely the constancy of the speed of light and the relativity principle,
- it must be consistent with the motion of the frame origins.

### Light-cone conditions

![](figures/speed_ligt_postulate.png)


Below are two equivalent ways of imposing the light cone constraints.


#### Linear constraints

**Right-moving light ray:**
A right-moving light ray emitted from the common origin satisfies $x=ct$ in $S$ and $x'=ct'$ in $S'$: the speed of light is constant and equal to $c$ in both frames.
Therefore, every point $X=(ct,x)^T$ satisfying $ct-x=0$ is transformed into $X'=(ct',x')^T=T(X)=MX$ with $ct'-x'=0$. By linearity, we must therefore have:
$$(ct' - x') = \lambda_+ (ct - x)$$
with $\lambda_+ \in \mathbb R$ to satisfy this constraint.

**Left-moving light ray:**
A left-moving ray satisfies $x=-ct$ and $x'=-ct'$. Preservation of these two lightlike conditions can be written

$$
ct' + x'=\lambda_-(ct + x),
$$

where $\lambda_-$ is a constant. Adding and subtracting the two light-cone relations gives

$$
ct'=act-bx,\qquad x'=-bct + ax,
$$
Equivalently,
$$X' = \begin{pmatrix}a & -b \\ -b & a\end{pmatrix} X$$

with

$$
a=\frac{\lambda_++\lambda_-}{2},\qquad
b=\frac{\lambda_+-\lambda_-}{2}.
$$

#### "More mathematical way"

$$X' = M X = \begin{pmatrix}m_{11} & m_{12} \\ m_{21} & m_{22}\end{pmatrix} X$$
Let $M$ be a point represented in $S$ by the coordinates $\Phi_S(M) = X_M = (ct_M, x_M)$ with $x_M = ct_M$ and in $S'$ with the coordinates $\Phi_{S'}(M) = X'_M = (ct'_M, x'_M)$. It should also fulfill $x'_M = ct'_M$.
Therefore,
$$ct'_M - x'_M = (m_{11} ct_M + m_{12} x_M) - (m_{21} ct_M + m_{22} x_M)$$
$$ct'_M - x'_M = \left((m_{11} + m_{12}) - (m_{21}+ m_{22})\right) x_M = 0 $$
This is true for any $x_M$, so it imposes the constraint: $m_{11} + m_{12} - m_{21}- m_{22} = 0$.

Similarly for any points $M$ on the trajectory of a left-emitted light ray $ct_M + x_M = 0$ and $ct'_M  + x'_M = 0$  
So
$$ct'_M + x'_M = (m_{11} ct_M + m_{12} x_M) + (m_{21} ct_M + m_{22} x_M)$$
$$ct'_M + x'_M = \left((-m_{11} + m_{12} ) + (-m_{21} ct_M + m_{22} )\right) x_M = 0$$
Leading to the second constraint:
$m_{11} - m_{12} + m_{21} - m_{22} = 0$

We can deduce from these two constraints that:
$$a = m_{11} = m_{22}, \qquad b = m_{21}= m_{12}$$
Giving the same result for the $M$ matrix.


### Origin of $S'$ expressed in $S$

![](figures/S_Sp_origins.png)
The trajectory $O'_t$ of the origin of $S'$ has $x'=0$ and follows $x=\text{v}t$ in $S$. Let $X=(ct,x)$ be a point on this trajectory, so $x=(\text{v}/c)ct=\beta ct$. In frame $S'$, the same point has coordinates $X'=(ct',0)$.
We therefore have:
$$x' = 0= - bct + a x = (- b + a \beta) ct,$$
Therefore $-b + a \beta = 0$, and   $b=a \beta$, so

$$X' = a \begin{pmatrix}1 & -\beta \\ -\beta  & 1\end{pmatrix} X$$
### Relativity principle
We still need to fix the value of $a$.
If $S'$ moves to the right relative to $S$ at speed $\text{v}$, then $S$ moves to the left relative to $S'$ at speed $\text{v}$ (oriented speed $-\text{v}$). By the relativity principle, the inverse transformation has the same form with the velocity reversed. Thus,
$$X = a \begin{pmatrix}1 & \beta \\ \beta  & 1\end{pmatrix} X'$$
(* we discuss why $a$ is the same in the appendix)
Combining these two equations gives
$$X'=a\begin{pmatrix}1&-\beta\\-\beta&1\end{pmatrix}\left(a\begin{pmatrix}1&\beta\\\beta&1\end{pmatrix}X'\right).$$
$$X' = a^2 \begin{pmatrix}1 - \beta^2  & 0 \\ 0  & 1 - \beta^2\end{pmatrix} X' = a^2 \left(1 - \beta^2 \right) X'$$
This must hold for all $X'$, so
$$a^2 \left(1 - \beta^2 \right) = 1$$
Because $a$ is real, $1-\beta^2$ cannot be negative. Equality is also impossible: if $|\beta|=1$, the left-hand side is zero and cannot equal one. Thus the transformation is invertible only when $|\beta|<1$, so inertial frames must have relative speed $|\text{v}|<c$.

Therefore:
$$a = \pm \gamma = \pm \frac1{\sqrt{1 - \beta^2}}$$
We choose the positive root, consistent with the standard orientation and the identity transformation when $\text{v}\to0$:

$$
a=\gamma=\frac{1}{\sqrt{1-\beta^2}},\qquad b=\gamma\beta, \qquad \beta=\frac{\text{v}}{c}.
$$
And thus:
$$\begin{pmatrix}ct' \\ x'\end{pmatrix}= \gamma \begin{pmatrix}1 & -\beta \\ -\beta & 1\end{pmatrix} \begin{pmatrix}ct \\ x\end{pmatrix}$$


Thus the Lorentz transformation in one spatial dimension is

$$
\boxed{x'=\gamma(x-\text{v}t),\qquad
t'=\gamma\left(t-\frac{\text{v}x}{c^2}\right),\qquad
\gamma=\frac{1}{\sqrt{1-\text{v}^2/c^2}}.}
$$

For a boost along $x$, transverse coordinates are unchanged: $y'=y$ and $z'=z$.

We can thus write this boost as
$$X'=\Lambda_x(\text{v})X.$$
The corresponding four-dimensional matrix form is
$$\begin{pmatrix}ct' \\ x' \\ y' \\ z'\end{pmatrix}=  \begin{pmatrix}\gamma & -\gamma \beta & 0 & 0 \\ -\gamma \beta & \gamma & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1\end{pmatrix} \begin{pmatrix}ct \\ x \\ y \\ z\end{pmatrix}$$





### Assumptions used in this derivation

The result uses:
- light-speed invariance,
- the concept of inertial frames in standard configuration,
- the equivalence and isotropy of inertial frames, which require the inverse map to have the same form with $\text{v}$ reversed,
- spacetime homogeneity and, consequently, linearity.

These transformations follow from the basic principles and assumptions of special relativity. This is a powerful result.


We can generalize these boosts in 3 dimensions and it gives:



## One boost in an arbitrary direction

A single standard boost with velocity vector $\vec{\text{v}}$ can be obtained from the 1D boost by rotating the velocity onto the $x$ axis, applying the known boost, and then rotating back. Let $R$ be a spatial rotation satisfying

$$
R\vec{\text{v}}=\text{v}\vec{e}_x,
$$

and extend it to spacetime with $U=\operatorname{diag}(1,R)$. Since $R$ is orthogonal, $U^{-1}=U^T$. With $\mathbf X=(ct,\vec r)^T$,

$$\mathbf X'=U^T\Lambda_x(\beta)U\mathbf X.
$$

Define $\vec\beta=\vec{\text{v}}/c$, $\beta=|\vec\beta|$, and $\gamma=(1-\beta^2)^{-1/2}$. Expanding the matrix product gives

$$\begin{aligned}
ct'&=\gamma\left(ct-\vec\beta\cdot\vec r\right),\\
\vec r'&=\vec r+\left[\frac{\gamma-1}{\beta^2}(\vec\beta\cdot\vec r)-\gamma ct\right]\vec\beta.
\end{aligned}
$$

For $\vec\beta=\beta\vec e_x$, this reduces to $x'=\gamma(x-\text{v}t)$ with unchanged $y,z$. At $\beta=0$, it is the identity. $(\gamma-1)/\beta^2$ has the finite limit $1/2$. Spatial rotations preserve $|\vec r|^2$, and the 1D boost preserves the interval, so this transformation also preserves $c^2t^2-|\vec r|^2$.


### Properties of Lorentz boosts


**Constant light speed**
By design, the Lorentz boost should preserve constant light speed in vacuum.
For $x=ct$,

$$
x'=\gamma(1- \beta)ct,\qquad ct'=\gamma(1- \beta)ct,
$$

so $x'=ct'$ and light still moves at $c$.


**Low-speed limit**
In the low speed limit, $\beta \to 0$, and
$$\gamma = \frac{1}{\sqrt {1 - \beta^2}} \approx 1 + \frac{1}{2} \beta^2$$

Therefore, the Galilean transformation is recovered to first order in the low-speed limit:

$$\begin{pmatrix}ct' \\ x'\end{pmatrix}= \begin{pmatrix}1 & -\beta \\ -\beta & 1\end{pmatrix} \begin{pmatrix}ct \\ x\end{pmatrix}.$$

**Inverse boost**
The change of frame $S\mapsto S'$ is
$$X'=\Lambda_x(\text{v})X.$$
The inverse map from $S'\mapsto S$ is obtained by interchanging primed and unprimed coordinates and replacing $\text{v}$ by $-\text{v}$:
$$X=\Lambda_x(-\text{v})X'.$$

The following figure shows how $\gamma$ depends on the fraction of the speed of light, $\beta=\text{v}/c$:
![](figures/gamma_beta.png)

**Simultaneous events**
Returning to the previous example, consider the two events $\Phi_S(A)=X_A=(ct_A=0,x_A=\Delta x/2)$ and $\Phi_S(B)=X_B=(ct_B=0,x_B=-\Delta x/2)$, where $\Delta x=x_A-x_B<0$ because $A$ is the left-hand strike. The observers are at positions $x_M=0$ in frame $S$ and $x'_M$ in the moving frame $S'$.
Their coordinates in frame $S'$ are $X_A'=\Lambda_x(\text{v})X_A$ and $X_B'=\Lambda_x(\text{v})X_B$. In particular:
$$ct_A' = \gamma (ct_A - \beta x_A) = -\frac{\gamma\beta \Delta x}{2} , \qquad ct_B' = \gamma (ct_B - \beta x_B) = + \frac{\gamma\beta \Delta x}{2}$$
Therefore, $$c\Delta t'=ct_A'-ct_B'=-\gamma\beta\Delta x.$$

If they are simultaneous in $S$, then $\Delta t=0$ but in $S'$

$$
\boxed{\Delta t'=-\gamma\frac{\text{v}\,\Delta x}{c^2}.}
$$

Separated events that are simultaneous in one frame are generally not simultaneous in another.

**Checkpoint:** If $A$ is $8\,\mathrm m$ to the left of $B$ and $S'$ moves right at $0.6c$, use the formula above to find $t'_A-t'_B$. The result is $+20\,\mathrm{ns}$: event $B$ occurs earlier in $S'$.


## Return to the lightning strikes: simultaneity depends on frame


For the lightning example, define the signed separation $\Delta x=x_A-x_B=-8\,\mathrm{m}$, with event $A$ at the left end and event $B$ at the right end. Take $\text{v}=\beta c=0.6c$ and $\gamma=1.25$. The Lorentz transformation gives

$$
c\Delta t'=-\gamma\beta\Delta x=-1.25\times0.6\times(-8)=+6\,\mathrm{m}.
$$
So, $\Delta t'=+6\,\mathrm{m}/c=+20\,\mathrm{ns}$: the right-hand strike $B$ occurs first in the train frame.

We can also calculate $\Delta x'$:
$$x'_A = \gamma (x_A - \beta ct_A) = \gamma \frac{\Delta x}{2}=-5\,\mathrm{m}$$
$$x'_B = \gamma (x_B - \beta ct_B) = -\gamma \frac{\Delta x}{2}=+5\,\mathrm{m}$$
$$\Delta x'=x'_A-x'_B=\gamma\Delta x=-10\,\mathrm{m}$$
Thus, the signed spatial-coordinate difference is $-10\,\mathrm{m}$. Since the events are not simultaneous in $S'$, this is not a length measurement of the platform in that frame.
### The same events in the train frame

The transformed strike coordinates, written as $(ct',x')$, are $X_A'=(+3\,\mathrm m, -5\,\mathrm m)$ and $X_B'=(-3\,\mathrm m, +5\,\mathrm m)$. The passenger is at rest at $x'=0$ and receives the right flash $B$ at $ct'=2\,\mathrm m$, then the left flash $A$ at $ct'=8\,\mathrm m$. The platform midpoint observer moves in this frame and receives both flashes together at $(x',ct')=(-3\,\mathrm m,5\,\mathrm m)$.

![](figures/train_platform_problem_Sp.png)

The platform observer's common reception event is compatible with the train's different emission times: the two signals travel different distances to that moving observer.

## Time dilation and length contraction

### Time dilation

Consider two ticks of a clock at rest in $S'$. They occur at the same position in that frame, so the elapsed time between them is the **proper time**, $\Delta\tau=\Delta t'$. In $S$, the clock moves at speed $\text{v}$, and the same ticks satisfy $\Delta x=\beta c\Delta t$. Substituting into the time transformation gives

$$c \Delta \tau = c \Delta t' = \gamma (c \Delta t - \beta \Delta x) = \gamma (1 - \beta^2) c \Delta t = \frac{c\Delta t}{\gamma}, $$
where we have used the fact that $1 - \beta^2 = \gamma^{-2}$.

Therefore

$$
\boxed{\Delta t=\gamma\Delta\tau.}
$$

The interval between the same two ticks is longer in a frame where the clock moves. Proper time is measured in the frame where the two events occur at one location.

**Checkpoint:** A clock records $4\,\mathrm{ns}$ between two ticks in its rest frame. If it moves at $0.6c$ relative to you, then $\gamma=1.25$ and you measure $\Delta t=5\,\mathrm{ns}$ between those ticks.

### Length contraction




Imagine a rod lying along the $x$-axis. In $S'$, the rod is stationary.
Its endpoints have fixed positions $x_A', x_B'$ ad its length is therefore:

$$  
L_0=x'_A-x'_B.  
$$
![[Pasted image 20261202164257.png]]
We call $L_0$ the **proper length** because it is measured in the frame where the rod is at rest.

Now imagine an observer in $S$. This observer sees the rod moving to the right.  and wants to measure its length.
It needs to record the positions of both endpoints **at exactly the same instant in your reference frame**.
Mathematically, this means:
$$  
\Delta t = t_A - t_B = 0
$$
This is the most important condition in the length-contraction derivation.
Notice that we are imposing simultaneity in $S$, not in $S'$.
So if we now consider the points A and B, we have
$$  
\Delta x'=\gamma(\Delta x-\beta c\Delta t).  
$$
As explained above, the measurements must be simultaneous in $S$:
$$  
\Delta t=0.  
$$
Substituting gives:
$$  
\Delta x'=\Delta x.  
$$
And therefore,

$$  
L = \Delta x=\frac{\Delta x'} \gamma = \frac{L_0}{\gamma}.  
$$

- $\Delta x'=L_0$ the rod's proper length.
- $\Delta x=L$: the rod's length measured in $S$.

| Effect                     | Events or condition to identify first                                | Result                                  |
| -------------------------- | -------------------------------------------------------------------- | --------------------------------------- |
| Time dilation              | Two ticks of one clock, at the same place in its rest frame          | $\Delta t=\gamma\Delta\tau$             |
| Length contraction         | Moving rod endpoints measured simultaneously in the observer's frame | $L=L_0/\gamma$                          |
| Relativity of simultaneity | Two separated events simultaneous in one frame                       | $\Delta t'=-\gamma\text{v}\Delta x/c^2$ |

## Relativistic addition of velocities

Differentiate the transformation for a particle moving along the $x$ axis:

$$
\boxed{u'=\frac{dx'}{dt'}=\frac{u-\text{v}}{1-u\text{v}/c^2},\quad \text{where }u=\frac{dx}{dt}}
$$

Indeed
$$x' = \gamma (x - \beta ct)$$
so we can differentiate:
$$dx' = \gamma (dx - \beta c dt)$$
Similarly,
$$ct' = \gamma (ct - \beta x)$$
so
$$c dt' = \gamma(cdt- \beta dx)$$
Define the velocities by $$u'=\frac{dx'}{dt'},\qquad u=\frac{dx}{dt}.$$
$$\frac{u'}{c}=\frac{\gamma(dx-\beta cdt)}{\gamma(cdt-\beta dx)}=\frac{\frac{dx}{dt}-\beta c}{c-\beta\frac{dx}{dt}}=\frac{u-\text{v}}{c(1-\frac{\text{v}u}{c^2})}$$
Therefore,
$$u'=\frac{u-\text{v}}{1-\text{v}u/c^2}.$$
This is the relativistic velocity-addition rule. For speeds much smaller than $c$, the denominator is close to 1, and classical addition is recovered. If $u=c$, then $u'=c$ for any $\text{v}<c$.




**Example:** if $u=0.9c$ in $S$ and $S'$ moves at $\text{v}=0.8c$ in the same direction, then

$$
u'=\frac{0.9c-0.8c}{1-(0.9)(0.8)}
=\frac{0.1}{0.28}c\approx0.357c.
$$
This is strikingly different from the Galilean transformation, which would have given $u'=0.1c$.

**Checkpoint:** A particle moves at $0.6c$ in $S$, while $S'$ moves at $0.8c$ in the same direction. Apply the velocity-addition rule to find $u'=(-0.2/0.52)c\approx-0.385c$. The negative sign means the particle moves left in $S'$.

If we instead consider a frame moving in the opposite direction, we replace $\text{v}$ by $-\text{v}$ in the previous formula, giving
$$w'=\frac{w+\text{v}}{1+\text{v}w/c^2}.$$
We represent this for $\beta=-\text{v}/c=-0.95$:
![](figures/w_p_w.png)
In particular, while a Galilean transformation could give values of $w'$ greater than the speed of light, the Lorentz boost prevents any object from exceeding the speed of light.


## Fizeau's moving-water experiment


![](figures/fizeau_exp.png)
Fizeau's 1851 experiment tested how the motion of a transparent medium affects the laboratory-frame speed of light. A light beam was split into two beams that travelled through flowing water in opposite directions and were then recombined. The flow changed the relative phase, which was measured. This experiment provides an important test of the velocity-addition formula.

Let's first consider the upper part of the interferometer.
Let water have refractive index $n$, so that the light's phase speed in the water's rest frame is approximately $u=c/n$. We call the water's rest frame $S$.
The laboratory frame $S'$ moves in the opposite direction at speed $\text{v}$.
In the lab frame,
$$u'_{\rm up}=\frac{u-\text{v}}{1-\text{v}u/c^2}=\frac{c/n-\text{v}}{1-\text{v}/(nc)}$$
At low speed, $\text{v}\ll c$, we have

$$u'_{\rm up}\approx\left(\frac{c}{n}-\text{v}\right)\left(1+\frac{\text{v}}{nc}\right)\approx\frac{c}{n}-\text{v}\left(1-\frac{1}{n^2}\right)$$
Similarly, in the lower frame of the interferometer
$$u'_{\rm down}=\frac{u+\text{v}}{1+\text{v}u/c^2}=\frac{c/n+\text{v}}{1+\text{v}/(nc)}$$
$$u'_{\rm down}\approx\left(\frac{c}{n}+\text{v}\right)\left(1-\frac{\text{v}}{nc}\right)\approx\frac{c}{n}+\text{v}\left(1-\frac{1}{n^2}\right)$$

The speed difference is therefore
$$u'_{\rm down}-u'_{\rm up}=2\text{v}\left(1-\frac{1}{n^2}\right)$$
Let $f= 1 -1/n^2$
The travel times in the two directions are:
$$t_{\rm up}=\frac{L}{u'_{\rm up}}=\frac{nL}{c}\frac{1}{1+fn\text{v}/c}\approx\frac{nL}{c}\left(1-\frac{fn\text{v}}{c}\right)$$
$$t_{\rm down}=\frac{L}{u'_{\rm down}}=\frac{nL}{c}\frac{1}{1-fn\text{v}/c}\approx\frac{nL}{c}\left(1+\frac{fn\text{v}}{c}\right)$$

The time difference is therefore:
$$t_{\rm down}-t_{\rm up}=2\frac{n^2L\text{v}}{c^2}f$$
The experimentally observed factor $f=1-1/n^2$ is thus well explained by special relativity.
## Summary

- Distant-event times should be assigned using a synchronization procedure tied to a frame.
- With light-cone preservation, relative motion, homogeneity, and isotropy/reciprocity between inertial frames, the one-dimensional Lorentz transformation follows directly.
- Simultaneity, time dilation, length contraction, and relativistic velocity addition are consequences of this transformation.
- Fizeau's experiment illustrates velocity addition in a moving medium.
- A single arbitrary-direction boost is obtained by rotation, a 1D boost, and the inverse rotation—not by composing non-collinear boosts.

The next lecture develops four-vectors and applies Lorentz transformations to energy and momentum.


## Appendix
### Original direct proof of interval invariance

**Proof:**
$$\begin{aligned}
ct'&=\gamma\left(ct-\vec\beta\cdot\vec r\right),\\
\vec r'&=\vec r+\left[\frac{\gamma-1}{\beta^2}(\vec\beta\cdot\vec r)-\gamma ct\right]\vec\beta.
\end{aligned}$$
Then
$$(ct')^2 = \gamma^2 \left((ct)^2 + (\vec \beta \cdot \vec r)^2 - 2 (ct)\vec \beta \cdot \vec r \right)$$
and
$$|\vec r'|^2 = \vec r' \cdot \vec r' = \vec r \cdot \vec r + 2 \left[\frac{\gamma-1}{\beta^2}(\vec\beta\cdot\vec r)-\gamma ct\right]\vec r \cdot\vec\beta + \left[\frac{\gamma-1}{\beta^2}(\vec\beta\cdot\vec r)-\gamma ct\right]^2\beta^2$$
So
$$(ct)^2 - |\vec r'|^2 = \left((ct)^2 - |\vec r|^2 \right) + (ct)^2 ( \gamma^2 - 1- \gamma^2 \beta^2) + (\gamma^2  + - 2 \frac{\gamma - 1}{\beta^2} - \frac{(\gamma - 1)^2}{\beta^2} ) (\vec \beta \cdot \vec r) ^2 + ( 2\gamma^2 - 2\gamma- 2 \gamma^2+ 2 \gamma) (ct) (\vec \beta \cdot \vec r)$$
Since 
$\gamma^2  = \frac{1}{1 - \beta ^2}$ so $\beta^2= \frac{\gamma^2 - 1}{\gamma^2}$ and $\gamma^2 \beta^2 = \gamma^2 - 1$, therefore:

$$(ct)^2 - |\vec r'|^2 - \left((ct)^2 - |\vec r|^2 \right) = (ct)^2 (0) + \left(\frac{(\gamma - 1)^2 - (\gamma - 1)^2}{\beta^2} \right) (\vec \beta \cdot \vec r) ^2 + (0) (ct) (\vec \beta \cdot \vec r) = 0$$

### Appendix: From additivity to linearity

**From additivity to linearity.**
We establish the linearity of $G$ by showing that $G(pX)=pG(X)$ for increasingly large sets of scalars $p$: first the integers, then the rationals, and finally the reals (assuming continuity).
We have established that $G$ is additive, i.e.  
$$\forall X, Y, \quad G(X+Y)=G(X)+G(Y).  $$ 
Setting $Y=-X$ yields $G(-X)=-G(X)$, and repeated addition implies $G(nX)=nG(X)$ for every integer $n \in \mathbb Z$.
Furthermore, let $q=p/n\in\mathbb{Q}$, where $p,n\in\mathbb{Z}$ and $n\neq0$. Set $Y=qX$, so that $pX=nY$. Then $G(pX)=pG(X)=nG(Y)=nG(qX)$, and therefore $G(qX)=pG(X)/n=qG(X)$.
Consequently, $G(qX)=qG(X)$ for every rational $q \in \mathbb Q$.
Now assume $G$ is continuous. For any $\lambda\in\mathbb{R}$, choose a sequence of rationals $q_n\to\lambda$. By continuity,  

$$
\begin{aligned}
G(\lambda X)
&=\lim_{n\to\infty}G(q_nX)\\
&=\lim_{n\to\infty}q_nG(X)\\
&=\lambda G(X).
\end{aligned}
$$
Thus, $G$ is homogeneous over the real scalars. Combining this with additivity, for all $X,Y$ and $\lambda,\beta\in\mathbb{R}$,

$$\boxed{G(\lambda X+\beta Y)=\lambda G(X)+\beta G(Y),}$$
which establishes that $G$ is linear. Therefore, $T(X)=G(X)+T(0)$ is affine.



### Appendix: Why scaling factor $a$ is the same?
In the main text, we have assumed that $a$  is the same for both Lorentz transformations from $S$ to $S'$ and from $S'$ to $S$.
Note that this is a scaling factor and we can use a symmetry argument to validate this statement.

For example let's assume that 

$$X'=a(\text v) \begin{pmatrix} 1&-\beta\\ -\beta&1 \end{pmatrix}X
$$

and

$$ X=a(-\text v) \begin{pmatrix} 1&+\beta\\ +\beta&1 \end{pmatrix}X',$$

without assuming first that $a(\text v) = a(-\text v)$ .

- $S$, with $S'$ moving at velocity $\text v$.
    
- $S'$, with $S$ moving at velocity $-\text v$.

The relativity principle says that the laws of physics must have the same form in both frames.
But the relativity principle alone does not immediately establish that

$$ a(-\text v)=a(\text v). $$

We need one additional symmetry argument.

The laws of physics do not distinguish "left" from "right". Reversing the spatial direction should not change the transformation's scale factor.

This is spatial isotropy.

Consequently,

$${a(-\text v)=a(\text v) =a}  $$



