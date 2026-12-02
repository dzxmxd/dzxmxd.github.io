---
title: 润哥人工智能习题-Bayes可信度
date: '2021-07-07T08:58:00Z'
lastmod: '2022-03-28T08:40:25Z'
url: /润哥人工智能习题-bayes可信度/
params:
  wordpress_id: 1334
categories:
- 专业学习
- 人工智能
---

<h5><strong>1. 设有如下知识:</strong></h5>

<p>R: IF E1 THEN (20,1) H1(0.06)<br/>R2: IF E2 THEN (10,1) H2(0.05)<br/>R3: IF E3 THEN (1,0.08) H3(0.4)</p>

<h5><strong>求: 当证据E1, E2, E3存在时, P(Hi | Ei) 的值各是多少?</strong></h5>

<p><strong>解：</strong></p>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>1</mn></msub><mo fence="true" lspace="0.05em" rspace="0.05em">|</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mfrac><mrow><msub><mtext>LS</mtext><mn>1</mn></msub><mo>×</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow></mrow><mrow><mrow><mo fence="true">(</mo><msub><mtext>LS</mtext><mn>1</mn></msub><mo>−</mo><mn>1</mn><mo fence="true">)</mo></mrow><mo>×</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>+</mo><mn>1</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>20</mn><mo>×</mo><mn>0.06</mn></mrow><mrow><mn>19</mn><mo>×</mo><mn>0.06</mn><mo>+</mo><mn>1</mn></mrow></mfrac><mo>≈</mo><mn>0.5607</mn></mrow><annotation encoding="application/x-tex">P\left( H_{1} \middle| E_{1} \right) = \frac{\text{LS}_{1} \times P\left( H_{1} \right)}{\left( \text{LS}_{1} - 1 \right) \times P\left( H_{1} \right) + 1} = \frac{20 \times 0.06}{19 \times 0.06 + 1} \approx 0.5607</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>2</mn></msub><mo fence="true" lspace="0.05em" rspace="0.05em">|</mo><msub><mi>E</mi><mn>2</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mfrac><mrow><msub><mtext>LS</mtext><mn>2</mn></msub><mo>×</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>2</mn></msub><mo fence="true">)</mo></mrow></mrow><mrow><mrow><mo fence="true">(</mo><msub><mtext>LS</mtext><mn>2</mn></msub><mo>−</mo><mn>1</mn><mo fence="true">)</mo></mrow><mo>×</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>2</mn></msub><mo fence="true">)</mo></mrow><mo>+</mo><mn>1</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>10</mn><mo>×</mo><mn>0.05</mn></mrow><mrow><mn>9</mn><mo>×</mo><mn>0.05</mn><mo>+</mo><mn>1</mn></mrow></mfrac><mo>≈</mo><mn>0.3448</mn></mrow><annotation encoding="application/x-tex">P\left( H_{2} \middle| E_{2} \right) = \frac{\text{LS}_{2} \times P\left( H_{2} \right)}{\left( \text{LS}_{2} - 1 \right) \times P\left( H_{2} \right) + 1} = \frac{10 \times 0.05}{9 \times 0.05 + 1} \approx 0.3448</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∵</mo><msub><mtext>LS</mtext><mn>3</mn></msub><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">\because\text{LS}_{3} = 1</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter is-resized"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∴</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>3</mn></msub><mo fence="true" lspace="0.05em" rspace="0.05em">|</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mi>P</mi><mrow><mo fence="true">(</mo><msub><mi>H</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.4</mn></mrow><annotation encoding="application/x-tex">\therefore P\left( H_{3} \middle| E_{3} \right) = P\left( H_{3} \right) = 0.4</annotation></semantics></math></span></figure></div>

<p></p>

<h5><strong>2. 设有如下规则:</strong></h5>

<p>R1: IF E1 THEN H (0.8)<br/>R2: IF E2 THEN H (0.6)<br/>R: IF E3 THEN H (-0.5)<br/>R4: IF E4 AND (E5 OR E6) THEN E1 (0.7)<br/>Rs :IF E7 AND E8 THEN E3 (0.9)<br/>且已知<br/>CF(E2) = 0.8, CF(E4) = 0.5, CF(E5) = 0.6, CF(E6) = 0.7, CF(E7) = 0.6, CF(E8) =<br/>0.9</p>

<h5><strong>求: H 的综合可信度 CF(H)。</strong></h5>

<p><strong>解：</strong></p>

由

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">R_{1}</annotation></semantics></math></span></figure></div>

得:

<div class="wp-block-image"><figure class="aligncenter is-resized"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>E</mi><mn>4</mn></msub><mtext> AND </mtext><msub><mi>E</mi><mn>5</mn></msub><mtext> OR </mtext><msub><mi>E</mi><mn>6</mn></msub><mo fence="true">)</mo></mrow><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>4</mn></msub><mtext> AND </mtext><msub><mi>E</mi><mn>5</mn></msub><mtext> OR </mtext><msub><mi>E</mi><mn>6</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{1} \right) = \text{CF}\left( E_{1},E_{4}\text{\ AND\ }E_{5}\text{\ OR\ }E_{6} \right) \times max\{ 0,\text{CF}\left( E_{4}\text{\ AND\ }E_{5}\text{\ OR\ }E_{6} \right)\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.7</mn><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mi>min</mi><mo>⁡</mo><mrow><mo fence="true">{</mo><msub><mrow><mi>C</mi><mi>F</mi><mo stretchy="false">(</mo><mi>E</mi></mrow><mn>4</mn></msub><mo fence="true">)</mo></mrow><mo separator="true">,</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mi>C</mi><mi>F</mi><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>5</mn></msub><mo fence="true">)</mo></mrow><mo separator="true">,</mo><mi>C</mi><mi>F</mi><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>6</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo><mo stretchy="false">}</mo><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{1} \right) = 0.7 \times max\{ 0,\min\left\{ {CF(E}_{4} \right),max\{ CF\left( E_{5} \right),CF\left( E_{6} \right)\}\}\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.7</mn><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mi>min</mi><mo>⁡</mo><mo stretchy="false">{</mo><mn>0.5</mn><mo separator="true">,</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0.6</mn><mo separator="true">,</mo><mn>0.7</mn><mo stretchy="false">}</mo><mo stretchy="false">}</mo><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{1} \right) = 0.7 \times max\{ 0,\min\{ 0.5,max\{ 0.6,0.7\}\}\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.35</mn></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{1} \right) = 0.35</annotation></semantics></math></span></figure></div>

由

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mi>s</mi></msub></mrow><annotation encoding="application/x-tex">R_{s}</annotation></semantics></math></span></figure></div>

得:

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>E</mi><mn>7</mn></msub><mtext> AND </mtext><msub><mi>E</mi><mn>8</mn></msub><mo fence="true">)</mo></mrow><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>7</mn></msub><mtext> AND </mtext><msub><mi>E</mi><mn>8</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{3} \right) = \text{CF}\left( E_{3},E_{7}\text{\ AND\ }E_{8} \right) \times max\{ 0,\text{CF}\left( E_{7}\text{\ AND\ }E_{8} \right)\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.9</mn><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mi>m</mi><mi>i</mi><mi>n</mi><mo stretchy="false">{</mo><mn>0.6</mn><mo separator="true">,</mo><mn>0.9</mn><mo stretchy="false">}</mo><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{3} \right) = 0.9 \times max\{ 0,min\{ 0.6,0.9\}\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.54</mn></mrow><annotation encoding="application/x-tex">\text{CF}\left( E_{3} \right) = 0.54</annotation></semantics></math></span></figure></div>

由

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">R_{1}</annotation></semantics></math></span></figure></div>

得:

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>1</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><mi>H</mi><mo separator="true">,</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>1</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}_{1}\left( H \right) = \text{CF}\left( H,E_{1} \right) \times max\{ 0,\text{CF}\left( E_{1} \right)\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>1</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.8</mn><mo>×</mo><mn>0.35</mn><mo>=</mo><mn>0.28</mn></mrow><annotation encoding="application/x-tex">\text{CF}_{1}\left( H \right) = 0.8 \times 0.35 = 0.28</annotation></semantics></math></span></figure></div>

由

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_{2}</annotation></semantics></math></span></figure></div>

得:

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>2</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><mi>H</mi><mo separator="true">,</mo><msub><mi>E</mi><mn>2</mn></msub><mo fence="true">)</mo></mrow><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>2</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}_{2}\left( H \right) = \text{CF}\left( H,E_{2} \right) \times max\{ 0,\text{CF}\left( E_{2} \right)\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>2</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.6</mn><mo>×</mo><mn>0.8</mn><mo>=</mo><mn>0.48</mn></mrow><annotation encoding="application/x-tex">\text{CF}_{2}\left( H \right) = 0.6 \times 0.8 = 0.48</annotation></semantics></math></span></figure></div>

由

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>3</mn></msub></mrow><annotation encoding="application/x-tex">R_{3}</annotation></semantics></math></span></figure></div>

得:

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>3</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><mi>H</mi><mo separator="true">,</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo>×</mo><mi>m</mi><mi>a</mi><mi>x</mi><mo stretchy="false">{</mo><mn>0</mn><mo separator="true">,</mo><mtext>CF</mtext><mrow><mo fence="true">(</mo><msub><mi>E</mi><mn>3</mn></msub><mo fence="true">)</mo></mrow><mo stretchy="false">}</mo></mrow><annotation encoding="application/x-tex">\text{CF}_{3}\left( H \right) = \text{CF}\left( H,E_{3} \right) \times max\{ 0,\text{CF}\left( E_{3} \right)\}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mn>3</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mo>−</mo><mn>0.5</mn><mo>×</mo><mn>0.54</mn><mo>=</mo><mo>−</mo><mn>0.27</mn></mrow><annotation encoding="application/x-tex">\text{CF}_{3}\left( H \right) = - 0.5 \times 0.54 = - 0.27</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∵</mo><msub><mtext>CF</mtext><mn>1</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>≥</mo><mn>0</mn><mtext> </mtext><mi>A</mi><mi>N</mi><mi>D</mi><mtext> </mtext><msub><mtext>CF</mtext><mn>2</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>≥</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">\because\text{CF}_{1}\left( H \right) \geq 0\ AND\ \text{CF}_{2}\left( H \right) \geq 0</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∴</mo><msub><mtext>CF</mtext><mrow><mn>1</mn><mo separator="true">,</mo><mn>2</mn></mrow></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><msub><mtext>CF</mtext><mn>1</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>+</mo><msub><mtext>CF</mtext><mn>2</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>−</mo><msub><mtext>CF</mtext><mn>1</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>×</mo><msub><mtext>CF</mtext><mn>2</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\therefore\text{CF}_{1,2}\left( H \right) = \text{CF}_{1}\left( H \right) + \text{CF}_{2}\left( H \right) - \text{CF}_{1}\left( H \right) \times \text{CF}_{2}\left( H \right)</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext>CF</mtext><mrow><mn>1</mn><mo separator="true">,</mo><mn>2</mn></mrow></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.28</mn><mo>+</mo><mn>0.48</mn><mo>−</mo><mn>0.28</mn><mo>×</mo><mn>0.48</mn><mo>=</mo><mn>0.6256</mn></mrow><annotation encoding="application/x-tex">\text{CF}_{1,2}\left( H \right) = 0.28 + 0.48 - 0.28 \times 0.48 = 0.6256</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∵</mo><msub><mtext>CF</mtext><mrow><mn>1</mn><mo separator="true">,</mo><mn>2</mn></mrow></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>≥</mo><mn>0</mn><mtext> </mtext><mi>A</mi><mi>N</mi><mi>D</mi><mtext> </mtext><msub><mtext>CF</mtext><mn>3</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>&lt;</mo><mn>0</mn></mrow><annotation encoding="application/x-tex">\because\text{CF}_{1,2}\left( H \right) \geq 0\ AND\ \text{CF}_{3}\left( H \right) &lt; 0</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>∴</mo><mi>C</mi><mi>F</mi><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>=</mo><mfrac><mrow><msub><mtext>CF</mtext><mrow><mn>1</mn><mo separator="true">,</mo><mn>2</mn></mrow></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mo>+</mo><msub><mtext>CF</mtext><mn>3</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow></mrow><mrow><mn>1</mn><mo>−</mo><mi>m</mi><mi>i</mi><mi>n</mi><mo stretchy="false">{</mo><mi mathvariant="normal">∣</mi><msub><mtext>CF</mtext><mrow><mn>1</mn><mo separator="true">,</mo><mn>2</mn></mrow></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mi mathvariant="normal">∣</mi><mo separator="true">,</mo><mi mathvariant="normal">∣</mi><msub><mtext>CF</mtext><mn>3</mn></msub><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mi mathvariant="normal">∣</mi><mo stretchy="false">}</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">\therefore CF\left( H \right) = \frac{\text{CF}_{1,2}\left( H \right) + \text{CF}_{3}\left( H \right)}{1 - min\{|\text{CF}_{1,2}\left( H \right)|,|\text{CF}_{3}\left( H \right)|\}}</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>CF</mtext><mrow><mo fence="true">(</mo><mi>H</mi><mo fence="true">)</mo></mrow><mfrac><mrow><mn>0.63</mn><mo>−</mo><mn>0.27</mn></mrow><mrow><mn>1</mn><mo>−</mo><mi>m</mi><mi>i</mi><mi>n</mi><mo stretchy="false">{</mo><mn>0.63</mn><mo separator="true">,</mo><mn>0.27</mn><mo stretchy="false">}</mo></mrow></mfrac><mo>=</mo><mn>0.49</mn></mrow><annotation encoding="application/x-tex">\text{CF}\left( H \right)\frac{0.63 - 0.27}{1 - min\{ 0.63,0.27\}} = 0.49</annotation></semantics></math></span></figure></div>

<p></p>

<h5><strong>3. 设 Ω = {红,黄,绿}, 有如下概率分配函数</strong></h5>

m({∅},{红}, {黄}, {红, 黄}, {绿}, {红, 黄, 绿}) = (0, 0.5, 0.2, 0.1, 0.1, 0.1)

<h5>设 A = {红, 黄}，<strong>求:m(Ω)、Bel(A) 和 Pl(A) 的值。</strong></h5>

<p><strong>解：</strong></p>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi><mrow><mo fence="true">(</mo><mi mathvariant="normal">Ω</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mo stretchy="false">[</mo><mi>m</mi><mrow><mo fence="true">(</mo><mrow><mo fence="true">{</mo><mo fence="true">}</mo></mrow><mo fence="true">)</mo></mrow><mo>+</mo><mi>m</mi><mrow><mo fence="true">(</mo><mrow><mo fence="true">{</mo><mo fence="true">}</mo></mrow><mo fence="true">)</mo></mrow><mo>+</mo><mi>m</mi><mo stretchy="false">(</mo><mo stretchy="false">{</mo><mo stretchy="false">}</mo><mo stretchy="false">)</mo><mo stretchy="false">]</mo></mrow><annotation encoding="application/x-tex">m\left( \Omega \right) = 1 - \lbrack m\left( \left\{ \right\} \right) + m\left( \left\{ \right\} \right) + m(\{\})\rbrack</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi><mrow><mo fence="true">(</mo><mi mathvariant="normal">Ω</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mrow><mo fence="true">(</mo><mn>0.5</mn><mo>+</mo><mn>0.2</mn><mo>+</mo><mn>0.1</mn><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.2</mn></mrow><annotation encoding="application/x-tex">m\left( \Omega \right) = 1 - \left( 0.5 + 0.2 + 0.1 \right) = 0.2</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>Bel</mtext><mrow><mo fence="true">(</mo><mi>A</mi><mo fence="true">)</mo></mrow><mo>=</mo><mi>m</mi><mrow><mo fence="true">(</mo><mrow><mo fence="true">{</mo><mo fence="true">}</mo></mrow><mo fence="true">)</mo></mrow><mo>+</mo><mi>m</mi><mrow><mo fence="true">(</mo><mrow><mo fence="true">{</mo><mo fence="true">}</mo></mrow><mo fence="true">)</mo></mrow><mo>+</mo><mi>m</mi><mo stretchy="false">(</mo><mo stretchy="false">{</mo><mo separator="true">,</mo><mo stretchy="false">}</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\text{Bel}\left( A \right) = m\left( \left\{ \right\} \right) + m\left( \left\{ \right\} \right) + m(\{,\})</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>Bel</mtext><mrow><mo fence="true">(</mo><mi>A</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>0.5</mn><mo>+</mo><mn>0.2</mn><mo>+</mo><mn>0.1</mn><mo>=</mo><mn>0.8</mn></mrow><annotation encoding="application/x-tex">\text{Bel}\left( A \right) = 0.5 + 0.2 + 0.1 = 0.8</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>PL</mtext><mrow><mo fence="true">(</mo><mi>A</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mi>B</mi><mi>e</mi><mi>l</mi><mo stretchy="false">(</mo><mi mathvariant="normal">¬</mi><mi>A</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\text{PL}\left( A \right) = 1 - Bel(\neg A)</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter is-resized"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>PL</mtext><mrow><mo fence="true">(</mo><mi>A</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mi>B</mi><mi>e</mi><mi>l</mi><mo stretchy="false">(</mo><mo stretchy="false">{</mo><mo stretchy="false">}</mo><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">\text{PL}\left( A \right) = 1 - Bel(\{\})</annotation></semantics></math></span></figure></div>

<div class="wp-block-image"><figure class="aligncenter"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>PL</mtext><mrow><mo fence="true">(</mo><mi>A</mi><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mi>m</mi><mrow><mo fence="true">(</mo><mrow><mo fence="true">{</mo><mo fence="true">}</mo></mrow><mo fence="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mn>0.1</mn><mo>=</mo><mn>0.9</mn></mrow><annotation encoding="application/x-tex">\text{PL}\left( A \right) = 1 - m\left( \left\{ \right\} \right) = 1 - 0.1 = 0.9</annotation></semantics></math></span></figure></div>

<p></p>

markdown的KaTeX公式好难导入，好像也没有合适好用的插件。

<p></p>

<p></p>
