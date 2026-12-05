export interface AiProject {
  slug: string;
  title: string;
  description: string;
  technologies: readonly string[];
  results: readonly string[];
  repository: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  caption: string;
}

export const aiProjects: readonly AiProject[] = [
  {
    slug: "predictive-maintenance",
    title:
      "Predictive Maintenance Using Deep Learning — NASA C-MAPSS Remaining Useful Life Prediction",
    description:
      "Predicts aircraft-engine remaining useful life from multivariate sensor histories in the NASA C-MAPSS dataset. The project compares MLP, LSTM, and temporal convolutional networks to study degradation patterns and support maintenance planning.",
    technologies: ["PyTorch", "MLP", "LSTM", "TCN", "Time-series forecasting"],
    results: [
      "Saved TCN FD001 evaluation reports test RMSE of 37.96 cycles and MAE of 28.25 cycles.",
      "Exports per-engine predictions, training curves, and evaluation summaries for inspecting model errors.",
    ],
    repository:
      "https://github.com/sazzeb/Remaining-Useful-Life-Prediction-Using-the-NASA-C-MAPSS",
    image: "rul.png",
    imageWidth: 1950,
    imageHeight: 750,
    caption:
      "Actual TCN FD001 test summary exported by the project. Metrics refer to the saved evaluation run.",
  },
  {
    slug: "tennis-performance",
    title:
      "Tennis Performance Classification Using Label Distribution Learning and Weighted k-Nearest Neighbors",
    description:
      "Models tennis performance as a distribution over five performance labels rather than assigning only one class. Using ATP 2024 match statistics, the notebook compares weighted nearest-neighbor methods with label-distribution learning baselines.",
    technologies: [
      "Python",
      "Label distribution learning",
      "Weighted k-NN",
      "ATP 2024",
    ],
    results: [
      "Processes 3,016 cleaned matches into 6,032 player instances with six performance features.",
      "WkNN-LDL records 5.19% 0/1 loss in the saved comparison; SA-BFGS performs best on the separately defined error-probability measure at 16.30%.",
    ],
    repository:
      "https://github.com/sazzeb/Statistical-learning-method-4/blob/main/CSCE5215_LDL_Tennis_Fixed.ipynb",
    image: "tennis.png",
    imageWidth: 1540,
    imageHeight: 614,
    caption:
      "Actual notebook output comparing classification loss and error probability across five methods.",
  },
  {
    slug: "image-watermarking",
    title:
      "Digital Image Watermarking and Copyright Protection Using Haar Wavelet Transform",
    description:
      "Embeds a grayscale watermark inside a cover image using Haar wavelet transforms, then extracts it to verify recovery. A MATLAB application exposes embedding modes, strength controls, image comparisons, and studies of compression, cropping, and resizing.",
    technologies: [
      "MATLAB",
      "Haar wavelets",
      "Image processing",
      "PSNR",
      "SSIM",
    ],
    results: [
      "The captured Balanced-mode example reports 44.29 dB PSNR and 0.9966 block SSIM for cover-image quality.",
      "That unchanged-image example achieves exact recovery: 0.000% bit error rate and normalized correlation of 1.00000; altered-image recovery depends on the operation and settings.",
    ],
    repository:
      "https://github.com/sazzeb/Hough-Transform/tree/main/Project_CSCE_5222",
    image: "watermark.png",
    imageWidth: 1745,
    imageHeight: 768,
    caption:
      "Actual application screenshot showing cover quality and watermark recovery measurements for one example.",
  },
  {
    slug: "travelwise-recommendation-system",
    title: "Data Visualization and Travel Recommendation System — Roamwise",
    description:
      "Roamwise is a travel data visualization project. A traveler selects dates, destinations, interests, and a budget, then uses a map, daily cost charts, and itinerary cards to compare suggested stays and see what each estimate includes.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "CSV",
      "Data visualization",
    ],
    results: [
      "In the report’s six-night Spain test, the engine compared 20 accommodation candidates and returned 10 itineraries. All 10 exceeded the traveler’s $2,000 budget.",
      "For the top-ranked stay, lodging, food, and priced activities totaled $2,355. Round-trip transport and local travel brought the estimate to $3,381.01. An activity with no usable price was excluded from both figures.",
    ],
    repository: "https://github.com/sazzeb/Roamwise",
    image: "roamwise-1.png",
    imageWidth: 947,
    imageHeight: 998,
    caption: "Roamwise compares daily trip costs by expense category.",
  },
  {
    slug: "information-retrieval",
    title:
      "C++ Information Retrieval Engine with Text Parsing, Tokenization, and Inverted Indexing",
    description:
      "This C++ project builds the index a search engine needs before it can rank results. It turns a collection of TREC documents into two lookup tables: one lists the terms in each document, and the other lists the documents containing each term.",
    technologies: [
      "C++17",
      "CMake",
      "Tokenization",
      "Porter stemming",
      "Inverted indexes",
    ],
    results: [
      "In the pictured example, the parser assigns “cat” term ID 1 and maps FT911-3546 to document ID 3546. The token stream contains “cat” twice; the inverted index records one posting for document 3546 with frequency 2.",
      "The indexer saves both dictionaries, the forward and inverted indexes, and offsets that let the lookup program seek directly to a term’s postings.",
    ],
    repository: "https://github.com/sazzeb/IR-Engine-Text-Parser",
    image: "ir-1.png",
    imageWidth: 1189,
    imageHeight: 516,
    caption: "Parser output showing the term dictionary, document dictionary, and normalized tokens.",
  },
  {
    slug: "email-threat-detection",
    title:
      "Machine Learning-Based Email Threat Detection and Classification System | 2025",
    description:
      "Classifies email text into harmful, malicious, phishing, solicited, and spam categories using TF-IDF features and supervised learning. The notebook compares Naive Bayes, LinearSVC, and logistic regression, with a Django application providing a text-classification interface.",
    technologies: ["Python", "scikit-learn", "TF-IDF", "Naive Bayes", "Django"],
    results: [
      "The saved notebook reports 100% test accuracy for all three compared classifiers on its 2,080-example test split.",
      "The displayed Naive Bayes confusion matrix covers all five categories. This is a saved experimental result, not an independently validated production detection rate.",
    ],
    repository: "https://github.com/sazzeb/spam-ham-web-app",
    image: "email.png",
    imageWidth: 740,
    imageHeight: 584,
    caption:
      "Actual Naive Bayes test confusion matrix extracted from the project notebook.",
  },
  {
    slug: "automated-essay-grading",
    title:
      "Automated Essay Grading and Performance Prediction Using Machine Learning | 2025",
    description:
      "Explores automated essay scoring using readability, writing errors, lexical diversity, and cohesion features. The notebook compares Lasso and decision-tree regression across school, college, and graduate essay groups, generating predicted scores and diagnostic plots.",
    technologies: [
      "Python",
      "NLP",
      "Lasso regression",
      "Decision trees",
      "Readability analysis",
    ],
    results: [
      "Produces score predictions for 1,814 essays: 1,690 school-level, 78 college-level, and 46 graduate-level examples.",
      "Exports actual-versus-predicted score plots and model comparisons. Saved decision-tree test R² values are negative for the college and graduate groups, indicating that further model validation and improvement are needed.",
    ],
    repository: "https://github.com/sazzeb/grading-system",
    image: "grading.png",
    imageWidth: 4170,
    imageHeight: 1459,
    caption:
      "Actual college-level Lasso prediction plot exported by the grading project.",
  },
  {
    slug: "query-retrieval",
    title: "Query Retrieval and Performance Analysis",
    description:
      "How much of a search topic should a retrieval engine use? This C++ experiment holds the document index and scoring rule fixed while comparing three versions of each query: title only, title plus description, and title plus narrative.",
    technologies: ["C++17", "CMake", "Vector space retrieval", "TREC"],
    results: [
      "Across four topics, adding the narrative raised mean recall from 19.083% to 24.492%, but reduced full-list mean precision from 1.810% to 0.190%. The longer queries found more relevant documents among many more matches.",
      "For Topic 353, seven of the first ten title-only results were judged relevant, compared with eight using the title and narrative. For Topic 352, neither setting put a judged relevant document in the first ten.",
    ],
    repository: "https://github.com/sazzeb/Query-Retrieval-and-Performance-Analys",
    image: "query-1.png",
    imageWidth: 715,
    imageHeight: 1096,
    caption: "Query processor output showing term weights, normalized scores, and ranked documents.",
  },
  {
    slug: "computer-vision",
    title: "Computer Vision: Image Segmentation and Feature Analysis",
    description:
      "Using a photograph of apples, this MATLAB project follows an image from raw pixels to measurements. It enhances the image, locates edges and corners, and isolates one connected foreground region to study its shape and texture.",
    technologies: ["MATLAB", "Image Processing Toolbox", "Morphology", "Harris corners"],
    results: [
      "In the pictured run, the cleaned foreground mask contained 68 connected regions. The largest covered 21,976 pixels. Of the 100 Harris corners retained across the image, only two lay inside that region.",
      "With smoothing held at the baseline setting, turning off morphological cleanup increased the region count from 68 to 299 on the original image. The sensitivity table shows how much the segmentation depends on those choices.",
    ],
    repository: "https://github.com/sazzeb/computer-vision-project",
    image: "vision-1.png",
    imageWidth: 1096,
    imageHeight: 741,
    caption: "MATLAB compares the original apples with grayscale, contrast-adjusted, and filtered images.",
  },
];
