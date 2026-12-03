*The goal is to understand a general principle of classical mechanics at a fundamental level: what assumptions lie behind it? Special relativity is mathematically relatively simple, but requires a conceptual shift from everyday intuition. We will identify which assumptions remain useful and which must be revised.*

```table-of-contents
```

## Euclidean geometry: building a mathematical framework


### "Mathematical truth"?

The starting point of a mathematical theory is a set of basic assumptions, called **axioms**, which are accepted as the foundations of a mathematical system. From these axioms, we use logical reasoning to derive theorems: statements that must be true *provided the axioms and rules of logic are accepted*.

Euclidean geometry is a beautiful example. Starting from a small set of postulates about points, lines and distances, Euclid developed a whole body of results about shapes and space. For instance, in Euclidean geometry, the angles of a triangle always add up to $180^\circ$.

But there is an important distinction: this does not necessarily mean that in *our* physical space, the angles of a triangle always add up to $180^\circ$. It means that the statement is mathematically true within the Euclidean framework. Other consistent geometries can be built from different assumptions and lead to different results.

**This distinction will be important for physics:** mathematics tells us what follows from a chosen set of assumptions; physics must determine which mathematical framework best describes the world we observe.

Euclidean geometry is one of the earliest systematic examples of an axiomatic mathematical theory. Its goal is to describe the properties of points, lines, planes and shapes in a flat space.

We begin with a small number of basic assumptions, called **axioms or postulates**, and use logical reasoning to derive more complex results. The resulting theorems are mathematically true within this framework.

### Core building blocks

Euclidean geometry starts with a few fundamental objects:
- **Point:** A location with no dimensions: no length, width or height.
- **Line:** A straight path extending indefinitely in both directions.
- **Plane:** A flat, two-dimensional surface extending indefinitely.
These objects are ideal mathematical concepts. A physical dot drawn on a board, for example, is never truly a point: it always has a finite size.

### Euclid's five postulates / Axioms

Euclid based his geometry on five fundamental postulates:
1. **Line segment**: A straight line segment can be drawn by joining any two points
2. **Infinite extension**: Any straight line segment can be extended indefinitely in a straight line.
3. **Circle creation:** A circle can be drawn with any chosen center and radius.
4. **Right angles**: All right angles are equal one to one another.
5. **Parallel postulate** If a straight line falling on two straight lines makes the interior angles on the same side less than two right angles, the two lines, if extended indefinitely, meet on that side (often simplified as: through a point not on a given line, there is exactly one parallel line)
    
The fifth postulate is particularly interesting. Unlike the others, it is less intuitively obvious and can be replaced by different assumptions, leading to entirely different geometries. This is the starting point for non-Euclidean geometry.

### Some important consequences

From these basic assumptions, we can derive many familiar properties:

- Angles along a straight line add up to $\pi$ (180°).
- Angles around a point add up to $2\pi$ (360°).
- The interior angles of a triangle add up to $\pi$ (180°).
- In a right-angled triangle, the Pythagorean theorem holds:

$$  
a^2+b^2=c^2  
$$
These are **theorems**, logically derived from the postulates / axioms.


### What does this tell us about mathematical truth?

Euclidean geometry illustrates an important idea: mathematical truth is conditional on the assumptions and logical rules of a framework.

For example, the statement that the angles of a triangle add up to 180° is necessarily true in Euclidean geometry. But in spherical geometry, where triangles are drawn on a curved surface, the sum can be greater than 180°.

We can see that in the following pictures

![](figures/octant_sphere.png)

This does not mean that one geometry is mathematically wrong. They are different, internally consistent mathematical frameworks, built on different assumptions.
Mathematics tells us what necessarily follows from a set of assumptions. Physics must tell us whether those assumptions provide a good description of the physical world.

The goal here is to find what are the mathematical assumptions behind classical physics and whether they are valid and consistent, in light of all the existing physics theories.

## Simple example
We will start by a simple example.

![](figures/simple_example.png)
Let a rock fall from rest from height $h$. How long does it take to reach the ground? Neglect air resistance and assume the gravitational field is uniform. A familiar solution is:
![](figures/simple_example_maths.png)
Newton's second law gives:
$$m \vec g = m \vec a$$
so $\vec a=\vec g=-g\vec z$. Since $\vec a=d\vec v/dt$, integrating gives
$$\vec v(t)=-gt\vec z+\vec v(0).$$
The rock is released from rest, so $\vec v(0)=0$. Integrating once more,
$$\vec r(t)=\vec r(0)-\frac12gt^2\vec z.$$
With $z(0)=h$, it reaches the ground at time $T$ satisfying $h-\frac12gT^2=0$, hence
$$T=\sqrt{\frac{2h}{g}}.$$

### The same experiment on a moving train
![](figures/simple_example_train.png)
Now repeat the experiment inside a train moving horizontally at constant velocity $\vec v_0=v_0\vec x$ relative to the ground. In the ground frame, the rock has this horizontal velocity at release, while its vertical motion remains the same. It therefore takes the same time $T=\sqrt{2h/g}$ to fall.
![](figures/simple_example_maths_train.png)

Alternatively, if the train moves uniformly and can be treated as an inertial frame, the problem is identical to the first one when described from inside the train. The train observer sees the rock fall vertically; the ground observer sees a curved trajectory. Both predict the same impact event.

All of this is correct, but what assumptions did we use to obtain the result?

| What we do                                                 | An assumption behind it                                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Assign a position to the rock                              | Space and a coordinate system are available                                                |
| Differentiate position to obtain velocity and acceleration | Time and position are well-defined, notion of Euclidian space and absolute universal time. |
| Apply Newton's second law                                  | Newtonian mechanics is an adequate model                                                   |
| Use a constant value of $g$                                | The gravitational field is approximately uniform                                           |
| Describe the event in the moving train                     | The train is approximately inertial                                                        |
| Obtain the same falling time in both frames                | Newtonian mechanics is Galilean invariant                                                  |

We will now make these assumptions explicit, starting with Newton's laws and Galilean invariance.

## Newton's laws of motion

Newton's laws are fundamental physical principles that relate the motion of bodies to the forces acting on them. They are expressed mathematically, but their status is different from mathematical axioms: they are models of nature whose predictions must be tested against experiments. Their validity is exceptionally strong in the domain of classical mechanics but they are not unquestionable truths independent of observation.

#### First Law: Law of Inertia.
An object remains at rest or continues to move at constant velocity in a straight line unless acted upon by a non-zero resultant external force.

#### Second Law: The Law of Momentum.
$$\sum \vec F_{\rm ext} = \frac{{\rm d} \vec p}{{\rm d}t}$$
For constant mass, $\vec p=m\vec v$, so this becomes $\sum \vec F_{\rm ext}=m\vec a$.

#### Third Law: Action and reaction.
$$\vec F_{1 \to 2} = - \vec F_{2 \to 1}$$

The first law introduces inertial motion and helps identify inertial reference frames. The second law gives the dynamics once the forces are specified. The third law is a useful rule for many mechanical interactions.


#### Underlying assumptions

These laws look fundamental, but already rely on assumptions that we want to make explicit. 
##### Absolute time
Let's look at the Law of Momentum, we first observe that there is a time derivative in the equation, so we need a concept of time. It requires an absolute and universal time that flows uniformly and independently of any external physical process or observer, acting as a single universal clock.
##### Absolute space
Newtonian mechanics assumes a three-dimensional **Euclidean space** in which positions, directions, angles, and distances can be defined. The spatial distance between nearby points is given by $ds^2=dx^2+dy^2+dz^2$. Positions are points of Euclidean affine space. The detailed geometry is not the topic of this lecture; the important point is that Newtonian mechanics assumes this familiar spatial structure.

In Newtonian mechanics, **absolute space** serves as an immovable, fixed background, where physical objects lives. A **reference frame** is a coordinate grid tied to a specific observer or lab, allowing them to measure positions against that space.

Newtonian inertial frames are at rest or move uniformly in a straight line relative to absolute space. Newton's theory treats this inertial structure as physically meaningful, although ordinary mechanical experiments do not reveal a laboratory's absolute position or uniform velocity; acceleration and rotation can be detected.
![](figures/euclidian_space.png)


## Galilean relativity or Galilean invariance

**Galilean relativity:**
*The laws of Newtonian mechanics have the same form in all inertial reference frames related by Galilean transformations.*

Galileo's principle concerns mechanics at this stage. We will test later whether it also applies to electromagnetism. It relies on two ideas: Newton's laws and inertial reference frames.

### Inertial reference frames
Galilean relativity says that Newton's laws apply in every inertial frame, not only in one particular frame.


**Inertial reference frame or Galilean reference frame**
*An inertial reference frame is a frame in which an isolated body (one with zero resultant external force) remains at rest or moves at constant velocity.*

This definition is operational: in practice, we identify a frame by checking whether sufficiently isolated bodies move uniformly in straight lines to the accuracy needed. Any frame moving at constant velocity relative to an inertial frame is also inertial in Newtonian mechanics.

Newtonian mechanics uses absolute space to define inertial motion, but its laws are invariant under a change between inertial frames. In that sense the absolute space does not make one uniformly translating frame mechanically privileged.

This is a relativity principle in the sense that no inertial reference frame is privileged for describing mechanical experiments. The laws of Newtonian mechanics are invariant under a Galilean boost (change of frame) from one inertial frame to another.

### Examples of inertial and non-inertial frames
- A train moving uniformly in a straight line is approximately inertial (if the earth is considered an inertial frame).
- An accelerating or braking car is non-inertial.
- A rotating carousel is non-inertial, even if its rotation rate is constant.


### Galilean boost
*A Galilean boost changes to a frame moving with constant velocity $\vec {\rm v}$ relative to the original frame.*

![](figures/reference_frames.png)

Let frame $S'$ move at velocity $\vec {\rm v}$ relative to frame $S$. The Galilean transformation is

$$
x'=x-{\rm v}_x t,\qquad y'=y-{\rm v}_y t,\qquad z'=z-{\rm v}_z t,\qquad t'=t.
$$

For a particle with position $\vec r$ and velocity $\vec v$, differentiating gives

$$
\vec v'=\vec v-\vec {\rm v},\qquad \vec a'=\vec a.
$$
The first results is the Galilean velocity formula.
Velocities depend on the frame, while acceleration is unchanged. This is the Galilean velocity-addition rule. Since Newton's second law uses acceleration (and the forces are described consistently in the translated frame), its form is unchanged by this transformation.

##### Symmetries
Thus Newton's equations are invariant under spatial translations and Galilean boosts (as well as rotations and shifts of the time origin).




## The tension with electromagnetism

### Maxwell's equations

Maxwell's equations relate electric and magnetic fields to charge density $\rho$ and current density $\vec j$:

$$
\begin{aligned}
\vec\nabla\cdot\vec E &= \frac{\rho}{\epsilon_0} &&\text{(Gauss's law)},\\
\vec\nabla\cdot\vec B &= 0 &&\text{(no magnetic monopoles)},\\
\vec\nabla\times\vec E &=-\frac{\partial\vec B}{\partial t} &&\text{(Faraday's law)},\\
\vec\nabla\times\vec B &= \mu_0\vec j+\mu_0\epsilon_0\frac{\partial\vec E}{\partial t} &&\text{(Ampère-Maxwell law)}.
\end{aligned}
$$

In empty space, away from charges and currents ($\rho=0$, $\vec j=0$), these reduce to
$$
\vec\nabla\cdot\vec E=0,\quad
\vec\nabla\cdot\vec B=0,\quad
\vec\nabla\times\vec E=-\frac{\partial \vec B}{\partial t},\quad
\vec\nabla\times\vec B=\mu_0\epsilon_0\frac{\partial \vec E}{\partial t}.
$$

Taking the curl of Faraday's law and using $\vec\nabla\times(\vec\nabla\times\vec E)=\vec\nabla(\vec\nabla\cdot\vec E)-\nabla^2\vec E$ gives

$$
\nabla^2\vec E-\mu_0\epsilon_0\frac{\partial^2\vec E}{\partial t^2}=0
$$
Same with the curl of the Ampère-Maxwell law:
$$\nabla^2\vec B-\mu_0\epsilon_0\frac{\partial^2\vec B}{\partial t^2}=0.$$

These are wave equations with constant propagation speed

$$
c=\frac{1}{\sqrt{\epsilon_0\mu_0}}\simeq 3\times10^8\ {\rm m\,s^{-1}}.
$$


The solutions include (complex) plane waves:

$$\vec E(\vec r,t)=\vec E_0 e^{i(\vec k\cdot\vec r-\omega t)} + c.c. $$
where $\vec k$ is the wave vector, $k=|\vec k|=2\pi/\lambda$, and $\omega=2\pi f$. In vacuum, the dispersion relation is $\omega=c|\vec k|$. Note that here, the speed of light $c$ is predicted by the electromagnetic theory; it is not introduced as the velocity of light relative to a specific material medium.

![](figures/electromagnetic_wave.png)



### A Galilean change of frame

Now compare inertial frames $S$ and $S'$, where $S'$ moves at constant speed $u$ in the $+x$ direction relative to $S$. For this demonstration, try the Galilean coordinate transformation:

$$
x'=x-ut,\qquad t'=t.
$$

Consider a plane wave traveling in the $+x$ direction in $S$, with phase $kx-\omega t$. The phase labels the wave crests, so the same crest must be described consistently in either coordinate system. Rewriting the phase using $x=x'+ut'$ and $t=t'$ gives

$$
kx-\omega t=k(x'+ut')-\omega t'=kx'-(\omega-ku)t'.
$$

Thus in the new coordinates its frequency is $\omega'=\omega-ku$, while its wave number is $k'=k$. If Maxwell's vacuum wave equation had the same form in $S'$, it would require $\omega'^2=c^2k'^2$. But for the wave with $\omega/k=c$, the transformed wave has

$$
\frac{\omega'}{k'}=\frac{\omega}{k}-u=c-u,
$$

This is the Galilean velocity-addition result. For $0<u<c$, $\omega'/k'=c-u$, so the transformed wave does not satisfy the same vacuum dispersion relation $\omega'^2=c^2k'^2$.

This plane-wave argument is a kinematic test of Galilean velocity addition. It does expose the incompatibility: **Galilean transformations do not preserve Maxwell's light wave equation**, so they do not preserve  Maxwell's equations.

We therefore have a tension between Newtonian mechanics, whose laws are invariant under Galilean boosts, and electromagnetism, which is not.

*Alternate way of showing this:
$$\vec E(x',t) = \vec E_0 e^{i \left(\omega t - k(x' + vt)\right)} + c.c. = \vec E_0 e^{i \left((\omega - k v) t - kx')\right)} + c.c.$$
So
$$\left(\frac{\partial^2}{\partial x'^2} - \frac{1}{c^2} \frac{\partial^2}{\partial t^2} \right) \vec E(x',t) = \left( \frac{(\omega - kv)^2 - \omega^2}{c^2}\right)\vec E(x',t)  \neq 0 $$
Which means that the wave equation is not valid in the new $S'$ reference frame.
*

### One tentative resolution: a preferred ether frame

One possible response is to restrict Galilean relativity to mechanics and suppose that Maxwell's equations hold in a preferred frame. Historically, familiar waves such as sound required a medium, so physicists explored whether light might also propagate through a medium that defines a preferred state of rest. This hypothetical medium was called the **luminiferous ether**.

#### The Michelson-Morley experiment
If Earth moves through the ether, a simple ether-wind model predicts different round-trip light travel times along different directions. The Michelson-Morley experiment tested this prediction by comparing the phase of light returning along perpendicular arms as the apparatus orientation changed. In the simplest model, assume each arm has length $L$, the apparatus moves through the ether at speed $v$, and the arms do not contract.

![](figures/ether.png)

- **Arm parallel to the motion:** in the ether frame, the light travels against the ether wind on the outbound leg and with it on the return leg. The round-trip time is

	$$
	t_{\parallel}=\frac{L}{c-v}+\frac{L}{c+v}
	=\frac{2Lc}{c^2-v^2}
	\simeq\frac{2L}{c}\left(1+\frac{v^2}{c^2}\right),
	$$

	where the approximation assumes $v\ll c$.

- **Arm perpendicular to the motion:** the light must travel diagonally in the ether frame to reach the moving mirror. Its transverse speed relative to the arm is $\sqrt{c^2-v^2}$, giving

	$$
	t_{\perp}=\frac{2L}{\sqrt{c^2-v^2}}
	\simeq\frac{2L}{c}\left(1+\frac{v^2}{2c^2}\right).
	$$

The simple model therefore predicts

$$
\Delta t=t_{\parallel}-t_{\perp}\simeq\frac{Lv^2}{c^3}.
$$

Rotating the apparatus by $90^\circ$ swaps the parallel and perpendicular arms, so the relative delay is predicted to change by approximately $2\Delta t$. This would shift the interference fringes. The expected orientation-dependent shift was not observed within experimental sensitivity. The result challenged the simplest ether-wind model, but did not by itself prove special relativity or rule out every possible ether model; Lorentz-FitzGerald length contraction was one historical alternative.


## The special-relativity resolution

We would like to retain three ideas:
- Newtonian mechanics as a highly successful description of mechanics.
- Maxwell's equations as a theory of electromagnetism and light.
- The principle that no inertial frame should be physically privileged.

But Galilean transformations preserve the form of Newtonian mechanics and fail to preserve Maxwell's equations. **Which assumption should change?** We could
- abandon the relativity principle for electromagnetism and introduce a preferred frame (Michelson-Morley's experiment),
- modify electromagnetic theory,
- or change the transformation law between inertial frames

Special relativity chooses the last route: it extends the relativity principle to all laws of physics, including electromagnetism, while changing the assumed structure of space and time.

Einstein's formulation is commonly summarized by two postulates:
1. **Principle of relativity:** the laws of physics have the same form in every inertial frame.
2. **Constancy of light speed:** in vacuum, every inertial observer measures light to travel at speed $c$, independent of the motion of the source.

 In relativity, $c$ is not the speed relative to an ether or to a specific frame. It is the same vacuum light speed measured by every inertial observer, so it becomes a **constant of physics**.

To make these postulates compatible, we do not abandon the idea of inertial frames or the relativity principle. We abandon the Newtonian assumption of **universal time** and the **Galilean transformations**, in which $t'=t$. Observers moving relative to one another do not share a universal clock or agree on the simultaneity of distant events. Space and time coordinates must instead be related by a transformation that mixes them.

Conceptually, this is a deeply radical conceptual change, but we will see in next lecture that its mathematical foundations (the Lorentz transformations) are not particularly complicated.

Special relativity
**Takeaway:**
- Keep the relativity principle
- Keep Maxwell's theory
- Revise Newtonian space-time.


