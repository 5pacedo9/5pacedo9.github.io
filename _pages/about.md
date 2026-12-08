---
permalink: /
title: "About me"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---


Hi! I'm Xuran Zhou (周煦然), an M.S. student in Computer Science at the University of California, San Diego.

I am currently working in [Prof. Julian McAuley](https://cseweb.ucsd.edu/~jmcauley/)'s group. I also collaborate with [Prof. Yujia Zheng](https://yjzheng.com/) at the University of Illinois Urbana-Champaign on causal representation learning and semantic alignment.

My research interests include **natural language processing**, **trustworthy large language models**, and **music information retrieval**. I am also interested in **fully automated DJ systems**, especially automatic music mixing and DJ set generation.

[**Explore my portfolio →**]({{ "/portfolio/" | relative_url }}) — selected research, music systems, and creative work.

---

## Education

**M.S. in Computer Science**  
**University of California, San Diego**  
Sep. 2025 – Expected Jun. 2027  

**B.E. in Computer Science and Technology**  
**Tongda College of Nanjing University of Posts and Telecommunications**  
Oct. 2020 – Jun. 2024  
Outstanding Graduate   
Advisor: [Prof. Lijie Xu](https://yjs.njupt.edu.cn/dsgl/nocontrol/college/dsfcxq.htm?dsJbxxId=9B9D05C52DB22DCFE050007F01006EFE)

---

## Publications and Preprints
{: #publications }

**[Tracing LLM Bias across Training: an Empirical Study on Bias Emergence, Training Configurations, and Mechanisms](https://arxiv.org/abs/2611.41054)**  
Omar Yahia<sup>&#42;</sup>, **Xuran Zhou**<sup>&#42;</sup>, Aaryan Gupta<sup>&#42;</sup>, Julian McAuley, and Xin Xu<sup>†</sup>.  
*arXiv preprint, arXiv:2611.41054*, 2026.  
<sup>&#42;</sup>Equal contribution (co-first authors). <sup>†</sup>Corresponding author.

**[How Causality Bridges the Semantic Gap](https://arxiv.org/abs/2610.02594)**  
Shuhao Zhang, **Xuran Zhou**, Han Guo, Pengtao Xie, and Yujia Zheng.  
*arXiv preprint, arXiv:2610.02594*, 2026. *Submitted to ICLR 2027.*

**MixWeaver: Stem-Aware Automatic DJ Transition Generation via Structured Discrete Optimization**  
**Xuran Zhou**, Xunyi Jiang, Churan Zhi, Junda Wu, and Julian McAuley.  
*Proceedings of the International Society for Music Information Retrieval Conference (ISMIR)*, 2026. **Accepted.**  
[Paper](https://drive.google.com/file/d/1AaciRYgY_9G7UyVaKr_Uq5cZ4sxyxWHH/view) · [Code](https://github.com/5pacedo9/MixWeaver) · [Poster](https://ismir2026program.ismir.net/poster_428.html#poster) · [Video](https://www.youtube.com/watch?v=jEbXhaBe8jw)

---

## Research

### How Causality Bridges the Semantic Gap (CausalBridge)

*University of Illinois Urbana-Champaign (Remote) · Jun. 2026 – Present · Advisor: Prof. Yujia Zheng*

I co-developed CausalBridge to infer names of unnamed observed and latent variables from numerical measurements. The framework combines causal discovery with structure-constrained semantic alignment, using a small set of known variable names as semantic anchors. I optimized variable embeddings under causal and statistical constraints and integrated them into open-weight LLMs through KV-prefix adapters and LoRA to generate variable names.

We evaluated CausalBridge on **five questionnaires and three robotics scenarios**, with 20–90% of variable names masked. On vehicle CAN channels at 50% masking, without supplied graphs, it achieved **2.2× the strongest baseline's NRR@1**.

### Tracing Biased Behaviors across LLM Training

*University of California, San Diego · Oct. 2025 – Present · Advisor: Prof. Julian McAuley*

I evaluated social bias across **780+ checkpoints** spanning pre-, mid-, and post-training, including **10 random seeds and 25 pretraining data recipes**. We found that bias emerges early in pretraining and remains broadly stable during later training, while data-mixture effects vary by bias type and benchmark.

I also applied within- and cross-model activation patching across several model families. Our findings suggest that post-training largely preserves the locations and representations of bias while modestly changing stereotypical preferences.

### MixWeaver: Stem-Aware Automatic DJ Transition Generation

*University of California, San Diego · Oct. 2025 – Jul. 2026 · Advisor: Prof. Julian McAuley*

I formulated automatic track-to-track DJ mixing as a constrained discrete optimization problem over stem-level gain curves. MixWeaver combines beat, tempo, key, and structure analysis with stem-specific transition candidates and genetic-algorithm search to generate controllable, musically coherent transitions. This work was accepted to ISMIR 2026.

We evaluated **2,000+ transition pairs**, with ablation studies favoring the full design. In a blinded A/B listening study with **23 listeners**, MixWeaver was preferred over the baseline in **69.1% of judgments**.

### Intro/Outro Generation for Electronic Music

*University of California, San Diego · Oct. 2026 – Present · Advisor: Prof. Julian McAuley*

I am investigating the generation of DJ-mixable intros for electronic music, targeting 16–32 bars with prominent drums, phrase-aligned entries, and seamless joins to the original track. Outro generation is planned as a follow-up.

I am designing a self-supervised protocol that reconstructs cropped intros from the remaining audio, with artist-disjoint splits and beat, structure, and stem annotations. Evaluation will cover beat-grid continuity, tempo and key consistency, phrase structure, and audio quality, alongside a proposed listening study of seam quality and mixability.

### Intelligent DJ Set Generation System

*Nanjing University of Posts and Telecommunications · Dec. 2023 – Jun. 2024 · Advisor: Prof. Lijie Xu*

I developed a DJ-set generation and music-library management system that produces playlists from user requirements and learned track attributes. The system combines a PyQt interface, a SQLite-backed music database, Essentia/TensorFlow models, and graph-based track relationships, reducing manual set planning from days to seconds.

---

## Industry Experience

**Jiangsu Delauney Information Technology Co., Ltd.**

- **Software Engineer** · Jul. 2024 – Feb. 2025  
- **Software Engineer Intern** · Oct. 2023 – Jun. 2024  

I worked on infrastructure digitalization, CAD secondary development, BIM collaboration platforms, and engineering data visualization. My work included developing functions for EICAD and SSDP (Xuanjing), as well as front-end and back-end components for engineering collaboration systems.

- **Underwater Terrain Analysis System:** I designed and implemented data-processing and visualization components using approximately 30 years of Yangzhou terrain data. The system compares terrain grids to estimate excavation and filling volumes and map deposition and erosion. Triangulated mesh modeling generates elevation cloud maps in approximately **20 seconds on average**.
- **Plan and Profile View Generation in EICAD:** I contributed to drawing generation for road and geotechnical structures extending over **200 km**. My work included encapsulating ObjectARX functions, structuring CAD and geotechnical data, generating plan, profile, and strata views, and implementing configurable drawing frames.

---

## Music and DJ

Outside research, I enjoy electronic music and perform as an amateur DJ. My DJ experience has strongly shaped my research interest in automatic DJ systems.

I participated in three editions of the IMF Electronic Music Festival and events hosted by HEYA Nanking. I am grateful to the INFINITY Electronic Music Club at Southeast University and HEYA Nanking for providing valuable performance opportunities.
