
const otherPublicationsData = [

  {
    "title": "SISMA: Semantic Face Image Synthesis with Mamba",
    "publisher": "International Conference on Image Analysis and Processing",
    "year": "2025",
    "authors": "Filippo Botti, Alex Ergasti, Tomaso Fontanini, Claudio Ferrari, Massimo Bertozzi, Andrea Prati",
    "abstract": "Diffusion Models have become very popular for Semantic Image Synthesis (SIS) of human faces. Nevertheless, their training and inference is computationally expensive and their computational requirements are high due to the quadratic complexity of attention layers. In this paper, we propose a novel architecture called SISMA, based on the recently proposed Mamba. SISMA generates high quality samples by controlling their shape using a semantic mask at a reduced computational demand. We validated our approach through comprehensive experiments with CelebAMask-HQ, revealing that our architecture not only achieves a better FID score yet also operates at three times the speed of state-of-the-art architectures. This indicates that the proposed design is a viable, lightweight substitute to transformer-based models.",
    "bibtex": "@misc{botti2025sismasemanticfaceimage,\ntitle={SISMA: Semantic Face Image Synthesis with Mamba},\nauthor={Botti, Filippo and Ergasti, Alex and Fontanini, Tomaso and Ferrari, Claudio and Bertozzi, Massimo and Prati, Andrea},\nyear={2025},\neprint={2509.17651},\narchivePrefix={link},\nprimaryClass={cs.CV},\nurl={https://arxiv.org/abs/2509.17651}\n}",
    "architecture_path": "./img_publications/sisma/arch.png",
    "results_path": [
      "./img_publications/sisma/results.png",
    ],
    "code": "",
    "link": "https://arxiv.org/abs/2509.17651"
  },
  {
    "title": "Avoiding shortcuts in unpaired image-to-image translation",
    "publisher": "International Conference on Image Analysis and Processing",
    "year": "2022",
    "authors": "Tomaso Fontanini, Filippo Botti, Massimo Bertozzi, Andrea Prati",
    "abstract": "Image-to-image translation is a very popular task in deep \
          learning. In particular, one of the most effective and popular approach\
          to solve it, when a paired dataset of examples is not available, is to\
          use a cycle consistency loss. This means forcing an inverse mapping in\
          order to reverse the output of the network back to the source domain\
          and reduce the space of all the possible mappings. Nevertheless, the network could learn to take shortcuts and softly apply the target domain in\
          order to make the reverse translation easier therefore producing unsatisfactory results. For this reason, in this paper an additional constraint\
          is introduced during the training phase of an unpaired image-to-image\
          translation network; this forces the model to have the same attention\
          both when applying the target domains and when reversing the translation. This approach has been tested on different datasets showing a\
          consistent improvement over the generated results.",
    "bibtex": "@inproceedings{fontanini2022avoiding,\ntitle={Avoiding shortcuts in unpaired image-to-image translation},\nauthor={Fontanini, Tomaso and Botti, Filippo and Bertozzi, Massimo and Prati, Andrea},\nbooktitle={International Conference on Image Analysis and Processing},\npages={463--475},\nyear={2022},\norganization={Springer}\n}",
    "architecture_path": "./img_publications/avoiding_shortcut/arch.png",
    "results_path": [
      "./img_publications/avoiding_shortcut/results1.png",
      "./img_publications/avoiding_shortcut/results2.png",
      "./img_publications/avoiding_shortcut/results3.png"
    ],
    "code": "https://github.com/FilippoBotti/Avoiding-Shortcuts-in-Unpaired-Image-to-Image-Translation",
    "link": "https://link.springer.com/chapter/10.1007/978-3-031-06427-2_39"
  },
  {
    "title": "Masked Style Transfer for Source-Coherent Image to Image Translation",
    "publisher": "Applied Sciences",
    "year": "2024",
    "authors": "Filippo Botti, Tomaso Fontanini, Massimo Bertozzi, Andrea Prati",
    "abstract": "The goal of image-to-image translation (I2I) is to translate images from one domain to another while maintaining the content representations.\
        A popular method for I2I translation involves the use of a reference image to guide the transformation process.\
        However, most of the architectures fail to maintain the input main characteristics and produce images too close to the reference during style transfer. \
        In order to avoid this problem, we propose a novel architecture which is able to perform source-coherent translation between multiple domains.\
        Our goal is to preserve input details during I2I translation by weighting the style code obtained from the reference images before applying it to the source image. Therefore, we choose to mask the reference images in an unsupervised way,\
        before extracting the style from them. By doing so, the input characteristics while performing style transfer are better maintained. As a result, we also increase the diversity in images generated by extracting style from the same reference. Additionally, the adaptive normalization layers, commonly used to inject styles into the model, are substituted with an attention mechanism for the purpose of increasing the quality in generated images. \
        Several experiments are performed on CelebA-HQ and AFHQ datasets in order to prove the efficacy of the proposed system. Quantitative results, measured with LPIPS and FID metrics, demonstrate the superiority the proposed architecture compared to the state of art.",
    "bibtex": "@article{botti2024masked,\ntitle={Masked Style Transfer for Source-Coherent Image-to-Image Translation},\nauthor={Botti, Filippo and Fontanini, Tomaso and Bertozzi, Massimo and Prati, Andrea},\njournal={Applied Sciences},\nvolume={14},\nnumber={17},\npages={7876},\nyear={2024},\npublisher={MDPI}\n}",
    "architecture_path": "./img_publications/masked_style/arch.png",
    "results_path": [
      "./img_publications/masked_style/results.png"
    ],
    "code": "https://github.com/FilippoBotti/Masked-Style-Transfer",
    "link": "https://www.mdpi.com/2076-3417/14/17/7876"
  },
]
const publications_data = [
  {
    "title": "HTR-MB: Combining Mamba and BiLSTM for Handwritten Text Recognition",
    "publisher": "Pattern Recognition",
    "year": "2026",
    "venue": "Pattern Recognition 2026",
    "authors": "Filippo Botti, Vittorio Bernuzzi, Tomaso Fontanini, Massimo Bertozzi, Andrea Prati",
    "abstract": "The goal of style transfer is, given a content image and a style source, generating a new image preserving the content but with the artistic representation of the style source. Most of the state-of-the-art architectures use transformers or diffusion-based models to perform this task, despite the heavy computational burden that they require. In particular, transformers use self- and cross-attention layers which have large memory footprint, while diffusion models require high inference time. To overcome the above, this paper explores a novel design of Mamba, an emergent State-Space Model (SSM), called Mamba-ST, to perform style transfer. To do so, we adapt Mamba linear equation to simulate the behavior of cross-attention layers, which are able to combine two separate embeddings into a single output, but drastically reducing memory usage and time complexity. We modified the Mamba's inner equations so to accept inputs from, and combine, two separate data streams. To the best of our knowledge, this is the first attempt to adapt the equations of SSMs to a vision task like style transfer without requiring any other module like cross-attention or custom normalization layers. An extensive set of experiments demonstrates the superiority and efficiency of our method in performing style transfer compared to transformers and diffusion models. Results show improved quality in terms of both ArtFID and FID metrics.",
    "short_abstract": "We introduce HTR-MB, a novel architecture for handwritten text recognition that combines bidirectional Mamba with BiLSTM layers. By effectively modeling both long-range and local dependencies, our approach achieves state-of-the-art recognition accuracy across multiple benchmarks without requiring large-scale pretraining.",
    "bibtex": `@article{botti2026htrmb,
      title = {HTR-MB: Combining Mamba and BiLSTM for Handwritten Text Recognition},
      journal = {Pattern Recognition},
      volume = {182},
      pages = {114858},
      year = {2027},
      issn = {0031-3203},
      doi = {https://doi.org/10.1016/j.patcog.2026.114858},
      url = {https://www.sciencedirect.com/science/article/pii/S0031320326018224},
      author = {Filippo Botti and Vittorio Bernuzzi and Tomaso Fontanini and Massimo Bertozzi and Andrea Prati},
    }`,
    "architecture_path": "./img_publications/mambast/arch.png",
    "results_path": [
      "./img_publications/mambast/results1.jpg",
      "./img_publications/mambast/results2.jpg"
    ],
    "image": "./img_publications/htr_mb/results1.png",
    "code": "https://github.com/FilippoBotti/HTR-MB",
    "link": "https://www.sciencedirect.com/science/article/pii/S0031320326018224"
  },
  {
    "title": "TECMO: Efficient Temporal Cross-Interaction Module for Long Synchronized Audio-Video Generation",
    "publisher": "IEEE Transactions on Multimedia (TMM)",
    "year": "2025",
    "venue": "IEEE TMM 2026",
    "authors": "Alex Ergasti, Giuseppe Gabriele Tarollo,Filippo Botti, Tomaso Fontanini, Claudio Ferrari, Massimo Bertozzi, Andrea Prati",
    "abstract": "Diffusion models have become the most popular approach for high-quality image generation, but their high computational cost still remains a significant challenge. To address this problem, we propose U-Shape Mamba (USM), a novel diffusion model that leverages Mamba-based layers within a U-Net-like hierarchical structure. By progressively reducing sequence length in the encoder and restoring it in the decoder through Mamba blocks, USM significantly lowers computational overhead while maintaining strong generative capabilities. Experimental results against Zigma, which is currently the most efficient Mamba-based diffusion model, demonstrate that USM achieves one-third the GFlops, requires less memory and is faster, while outperforming Zigma in image quality. Frechet Inception Distance (FID) is improved by 15.3, 0.84 and 2.7 points on AFHQ, CelebAHQ and COCO datasets, respectively. These findings highlight USM as a highly efficient and scalable solution for diffusion-based generative models, making high-quality image synthesis more accessible to the research community while reducing computational costs.",
    "bibtex": `@ARTICLE{ergasti2026tecmo,
      author={Ergasti, Alex and Tarollo, Giuseppe and Botti, Filippo and Fontanini, Tomaso and Ferrari, Claudio and Bertozzi, Massimo and Prati, Andrea},
      journal={IEEE Transactions on Multimedia}, 
      title={TECMO: Efficient Temporal Cross-Interaction Module for Long Synchronized Audio-Video Generation}, 
      year={2026},
      volume={28},
      number={},
      pages={12533-12543},
      keywords={Modeling;Videos;Conferences;Windows;Sequential analysis;Diffusion models;Measurement;Audio-visual systems;Sequences;Computers;Deep learning;diffusion models;generative AI},
      doi={10.1109/TMM.2026.3717470}}`,
    "architecture_path": "./img_publications/tecmo/arch.png",
    "results_path": [
      "./img_publications/tecmo/results1.png",
      "./img_publications/tecmo/results2.png",
      "./img_publications/tecmo/results3.png"
    ],
    "short_abstract": "We propose TECMO, a transformer-based architecture for long-form synchronized audio-video generation. By introducing an efficient temporal cross-interaction module and a rolling flow-matching framework, our method improves multimodal synchronization and generation quality while reducing computational overhead.",
    "image": "./img_publications/tecmo/results1.png",
    "code": "https://github.com/ErgastiAlex/TECMO-FLAV",
    "link": "https://ieeexplore.ieee.org/abstract/document/11626032"
  },
  {
    "title": "Mamba-ST: State space model for efficient style transfer",
    "publisher": "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",
    "year": "2025",
    "venue": "WACV 2025",
    "authors": "Filippo Botti, Alex Ergasti, Leonardo Rossi, Tomaso Fontanini, Claudio Ferrari, Massimo Bertozzi, Andrea Prati",
    "abstract": "The goal of style transfer is, given a content image and a style source, generating a new image preserving the content but with the artistic representation of the style source. Most of the state-of-the-art architectures use transformers or diffusion-based models to perform this task, despite the heavy computational burden that they require. In particular, transformers use self- and cross-attention layers which have large memory footprint, while diffusion models require high inference time. To overcome the above, this paper explores a novel design of Mamba, an emergent State-Space Model (SSM), called Mamba-ST, to perform style transfer. To do so, we adapt Mamba linear equation to simulate the behavior of cross-attention layers, which are able to combine two separate embeddings into a single output, but drastically reducing memory usage and time complexity. We modified the Mamba's inner equations so to accept inputs from, and combine, two separate data streams. To the best of our knowledge, this is the first attempt to adapt the equations of SSMs to a vision task like style transfer without requiring any other module like cross-attention or custom normalization layers. An extensive set of experiments demonstrates the superiority and efficiency of our method in performing style transfer compared to transformers and diffusion models. Results show improved quality in terms of both ArtFID and FID metrics.",
    "short_abstract": "We propose Mamba-ST, the first Mamba-based architecture for efficient image style transfer. By modifying Mamba's internal equations to directly fuse content and style representations, our method eliminates the need for cross-attention while achieving competitive generation quality with substantially reduced computational costs.",
    "bibtex": `@inproceedings{Botti_2025,
      title={Mamba-ST: State Space Model for Efficient Style Transfer},
      url={http://dx.doi.org/10.1109/WACV61041.2025.00757},
      DOI={10.1109/wacv61041.2025.00757},
      booktitle={2025 IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)},
      publisher={IEEE},
      author={Botti, Filippo and Ergasti, Alex and Rossi, Leonardo and Fontanini, Tomaso and Ferrari, Claudio and Bertozzi, Massimo and Prati, Andrea},
      year={2025},
      month=Feb, pages={7797-7806}}`,
    "architecture_path": "./img_publications/mambast/arch.png",
    "results_path": [
      "./img_publications/mambast/results1.jpg",
      "./img_publications/mambast/results2.jpg"
    ],
    "image": "./img_publications/mambast/copertina.png",
    "code": "https://github.com/FilippoBotti/MambaST",
    "link": "https://arxiv.org/abs/2409.10385"
  },
  {
    "title": "U-shape mamba: State space model for faster diffusion",
    "publisher": "Proceedings of the Computer Vision and Pattern Recognition Conference",
    "year": "2025",
    "venue": "CVPR (Workshop) 2025",
    "authors": "Alex Ergasti, Filippo Botti, Tomaso Fontanini, Claudio Ferrari, Massimo Bertozzi, Andrea Prati",
    "abstract": "Diffusion models have become the most popular approach for high-quality image generation, but their high computational cost still remains a significant challenge. To address this problem, we propose U-Shape Mamba (USM), a novel diffusion model that leverages Mamba-based layers within a U-Net-like hierarchical structure. By progressively reducing sequence length in the encoder and restoring it in the decoder through Mamba blocks, USM significantly lowers computational overhead while maintaining strong generative capabilities. Experimental results against Zigma, which is currently the most efficient Mamba-based diffusion model, demonstrate that USM achieves one-third the GFlops, requires less memory and is faster, while outperforming Zigma in image quality. Frechet Inception Distance (FID) is improved by 15.3, 0.84 and 2.7 points on AFHQ, CelebAHQ and COCO datasets, respectively. These findings highlight USM as a highly efficient and scalable solution for diffusion-based generative models, making high-quality image synthesis more accessible to the research community while reducing computational costs.",
    "bibtex": `@inproceedings{Ergasti_2025,
      title={U-Shape Mamba: State Space Model for Faster Diffusion},
      url={http://dx.doi.org/10.1109/CVPRW67362.2025.00307},
      DOI={10.1109/cvprw67362.2025.00307},
      booktitle={2025 IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW)},
      publisher={IEEE},
      author={Ergasti, Alex and Botti, Filippo and Fontanini, Tomaso and Ferrari, Claudio and Bertozzi, Massimo and Prati, Andrea},
      year={2025},
      month=June, pages={3242-3249}}`,
    "architecture_path": "./img_publications/ushape/arch.png",
    "results_path": [
      "./img_publications/ushape/results1.png",
      "./img_publications/ushape/results2.png",
      "./img_publications/ushape/results3.png"
    ],
    "short_abstract": "We introduce U-Shape Mamba, an efficient diffusion architecture that integrates Mamba blocks into a hierarchical U-Net structure. By progressively reducing sequence length, our approach significantly lowers computational and memory costs while improving image generation quality compared to existing Mamba-based diffusion models.",
    "image": "./img_publications/ushape/results.png",
    "code": "https://github.com/ErgastiAlex/U-Shape-Mamba",
    "link": "https://arxiv.org/abs/2504.13499"
  },
  {
    "title": "Revisiting Text-Guided Style Transfer Through Mamba: A Fast and Memory-Efficient Architecture",
    "publisher": "IEEE Access",
    "year": "2026",
    "venue": "IEEE Access 2026",
    "authors": "Filippo Botti, Teresa Calzetti, Alex Ergasti, Tomaso Fontanini, Claudio Ferrari, Massimo Bertozzi, Andrea Prati",
    "abstract": "Diffusion models have become the most popular approach for high-quality image generation, but their high computational cost still remains a significant challenge. To address this problem, we propose U-Shape Mamba (USM), a novel diffusion model that leverages Mamba-based layers within a U-Net-like hierarchical structure. By progressively reducing sequence length in the encoder and restoring it in the decoder through Mamba blocks, USM significantly lowers computational overhead while maintaining strong generative capabilities. Experimental results against Zigma, which is currently the most efficient Mamba-based diffusion model, demonstrate that USM achieves one-third the GFlops, requires less memory and is faster, while outperforming Zigma in image quality. Frechet Inception Distance (FID) is improved by 15.3, 0.84 and 2.7 points on AFHQ, CelebAHQ and COCO datasets, respectively. These findings highlight USM as a highly efficient and scalable solution for diffusion-based generative models, making high-quality image synthesis more accessible to the research community while reducing computational costs.",
    "bibtex": `@ARTICLE{botti2026tgstm,
      author={Botti, Filippo and Calzetti, Teresa and Ergasti, Alex and Fontanini, Tomaso and Prati, Andrea},
      journal={IEEE Access}, 
      title={Revisiting Text-Guided Style Transfer Through Mamba: A Fast and Memory-Efficient Architecture}, 
      year={2026},
      volume={14},
      number={},
      pages={74541-74552},
      keywords={Modeling;Decoding;Conferences;Computers;Architecture;Computer architecture;Computer vision;Painting;Paints;Training;Deep learning;Mamba;style transfer},
      doi={10.1109/ACCESS.2026.3692952}}`,
    "architecture_path": "./img_publications/ushape/arch.png",
    "results_path": [
      "./img_publications/ushape/results1.png",
      "./img_publications/ushape/results2.png",
      "./img_publications/ushape/results3.png"
    ],
    "short_abstract": "We propose a lightweight Mamba-based architecture for efficient text-guided style transfer. By integrating text conditioning directly into Mamba's state-space dynamics and leveraging multi-scale VGG features, our method enables attention-free cross-modal fusion, achieving strong style alignment and content preservation with reduced computational and memory costs.",
    "image": "./img_publications/tgstm/results.png",
    "code": "https://github.com/FilippoBotti/Revisiting-Text-Guided-Style-Transfer-through-Mamba-A-Fast-and-Memory-Efficient-Architecture",
    "link": "https://ieeexplore.ieee.org/abstract/document/11516615"
  },
];
