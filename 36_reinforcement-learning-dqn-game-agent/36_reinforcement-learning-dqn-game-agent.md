# 36. Reinforcement Learning — Training an Agent to Play a Game (DQN)

**Tier:** Advanced (36/50) | **Estimated time:** 10 hours | **Prerequisites:** [20. Neural Networks From Scratch](../20_neural-networks-mnist-digit-classification/20_neural-networks-mnist-digit-classification.md)

## Objective
Implement tabular Q-learning on a simple environment, then scale up to Deep Q-Networks (DQN) with a neural network function approximator on a classic control or Atari-style game, learning the reinforcement learning paradigm from first principles: agents, environments, rewards, and the exploration-exploitation trade-off.

## Why this matters
Reinforcement learning is a fundamentally different paradigm from everything else in this curriculum — there's no fixed dataset, the agent generates its own training data through interaction, and it must balance exploring the unknown against exploiting what it already knows works. RL underlies recommendation system exploration strategies, robotics, game-playing AI, and (as you'll see in later projects) the reinforcement learning from human feedback (RLHF) techniques used to align large language models.

## The dataset
No pre-existing dataset — you'll use `Gymnasium` (formerly OpenAI Gym) environments. Start with `FrozenLake` (tiny, discrete, perfect for tabular Q-learning) and progress to `CartPole` and then a simple Atari game (e.g., `Pong` or `Breakout`, compute permitting) for the DQN portion.

## Suggested tools
`Gymnasium`, `numpy`, `PyTorch` or `TensorFlow/Keras` (for DQN), `matplotlib`.

## Milestones
1. **Understand the RL loop**: implement a random-action baseline agent on `FrozenLake`, tracking the agent-environment interaction loop (state, action, reward, next state) explicitly, and report the random baseline's success rate.
2. **Tabular Q-learning**: implement Q-learning with a Q-table on `FrozenLake`, including an epsilon-greedy exploration policy with decay, and train until the agent reliably reaches the goal — plot success rate over training episodes.
3. **Exploration-exploitation experiments**: vary the epsilon decay schedule (fast vs. slow decay) and the learning rate, and show how each affects both learning speed and final policy quality.
4. **Scale to continuous state space**: move to `CartPole` (continuous state space, ruling out a simple Q-table) and implement a Deep Q-Network, using a neural network to approximate Q-values from the raw state.
5. **Experience replay and target networks**: implement experience replay (storing and randomly sampling past transitions) and a separate target network (updated periodically, not every step), and explain why naive online DQN training without these stabilizers tends to diverge.
6. **Ablation of DQN stabilizers**: train DQN variants with experience replay removed, and with the target network removed, and show the resulting training instability compared to the full DQN — making the necessity of each component concrete rather than assumed.
7. **Reward curve analysis**: plot episode reward over training (with a moving average, since raw episode rewards are noisy) for your full DQN, and diagnose the characteristic RL training pattern of noisy but improving performance.
8. **Evaluate the trained policy**: run the fully-trained (epsilon=0, greedy) policy for multiple evaluation episodes, report average reward and its variance, and qualitatively describe the learned behavior (e.g., watch a rendered episode if your environment supports it).

## Deliverables
- A Q-learning success-rate-over-episodes plot for `FrozenLake`, with an exploration schedule sensitivity comparison.
- A full DQN implementation with experience replay and a target network, trained on `CartPole` (or further, on an Atari game).
- An ablation showing DQN training instability when experience replay or the target network is removed.
- A final evaluation of the trained greedy policy (average reward, variance, qualitative behavior description).

## Skills & concepts covered
- The reinforcement learning problem formulation (agent, environment, state, action, reward, policy)
- Q-learning and the Bellman equation
- Epsilon-greedy exploration and exploration-exploitation trade-offs
- Function approximation for RL (neural networks as Q-value estimators)
- Experience replay and target networks as DQN stabilization techniques
- Reward curve interpretation under high training variance
- Policy evaluation distinct from training performance

## Time budget
- RL loop and random baseline: 1 hr
- Tabular Q-learning: 2 hr
- Exploration-exploitation experiments: 1.5 hr
- DQN implementation: 2.5 hr
- Stabilizer ablation: 1.5 hr
- Final evaluation and write-up: 1.5 hr

## Evaluation checklist
- [ ] A random-action baseline is established before any learning algorithm is applied
- [ ] Tabular Q-learning's success rate improves visibly over training episodes, plotted explicitly
- [ ] At least two exploration schedules are compared and their effect on learning is discussed
- [ ] DQN correctly implements both experience replay and a target network
- [ ] An ablation demonstrates DQN's instability when either stabilizer is removed
- [ ] The final trained policy is evaluated separately from training (greedy, epsilon=0) with reported variance across episodes

## Common pitfalls
- Judging RL training progress from a single episode's reward, which is extremely noisy — always use a moving average over many episodes.
- Forgetting to decay epsilon over training, leaving the agent stuck exploring randomly forever (or decaying it too fast, causing premature convergence to a suboptimal policy).
- Updating the target network every single step (defeating its purpose of providing a stable target) instead of periodically (e.g., every N steps or via soft/Polyak updates).
- Training on a tiny replay buffer, which causes highly correlated sequential samples and undermines the point of experience replay (decorrelating training data).

## Stretch goals
- Implement Double DQN to address Q-value overestimation bias, and compare its learned Q-values against vanilla DQN's.
- Scale up to a simple Atari game (e.g., Pong) with a convolutional Q-network processing raw pixel frames, and observe the added complexity of frame stacking and preprocessing.
- Implement a simple policy-gradient method (e.g., REINFORCE) on `CartPole` and compare its training characteristics (variance, sample efficiency) against DQN's value-based approach.

## Further reading / concepts to research
- The Bellman equation and its role as the recursive foundation of value-based RL
- The overestimation bias in Q-learning and how Double DQN addresses it
- Policy-based vs. value-based RL methods, and why each has different variance/bias trade-offs
