import type { AiProject } from "./ai-projects";

export interface AiProjectImage {
  file: string;
  caption: string;
  width: number;
  height: number;
}

interface AiCaseStudy {
  overview: readonly string[];
  approach: readonly string[];
  importance: readonly string[];
  future: readonly string[];
  images: readonly AiProjectImage[];
}

export const aiCaseStudies: Record<string, AiCaseStudy> = {
  "query-retrieval": {
    overview: [
      "The report tests four TREC topics against 5,368 documents and 32,645 indexed terms. Each topic supplies a short title, a description, and a narrative about relevance. Running the three field combinations separately shows whether extra wording brings useful documents to the top or merely produces a longer list.",
    ],
    approach: [
      "Normalize and stem the selected query text, then weight each term by its frequency and inverse document frequency (TF-IDF). A term found in fewer documents receives more weight.",
      "Visit the posting lists for matching terms and rank positive matches by cosine similarity. The score compares the query with the whole document vector, not just the words they share.",
      "Compare rankings with the supplied relevance judgments. Report precision and recall over all positive matches as well as precision at ten, so early results can be assessed separately.",
    ],
    importance: [
      "The collection itself limits recall. For the British Chunnel topic, only two of 52 documents judged relevant were present. Changing query wording could move those two higher but could not retrieve the other 50.",
    ],
    future: [
      "Repeat the timing runs and evaluate more topics before generalizing the trade-off. Compare alternative term weights against the same collection and judgments.",
    ],
    images: [
      {
        file: "query-2.png",
        caption: "Ranked matches with relevance judgments and per-query evaluation measures.",
        width: 696,
        height: 1160,
      },
      {
        file: "query-3.png",
        caption: "Query performance summary and a comparison of retrieval settings.",
        width: 997,
        height: 1179,
      },
      {
        file: "query-4.png",
        caption: "Precision, recall, top-ten results, and retrieval time for three versions of each query.",
        width: 630,
        height: 1194,
      },
    ],
  },
  "computer-vision": {
    overview: [
      "The aim is to explain what classical image-processing operations extract from a photograph, not to recognize or count apples. The apple image makes that distinction visible: a bright patch selected by intensity need not cover a whole fruit.",
    ],
    approach: [
      "Convert RGB to grayscale, stretch the contrast, and suppress noise with median and Gaussian filters. Compare the stages side by side before interpreting their edges.",
      "Use horizontal and vertical Sobel gradients to locate intensity changes. Harris corner detection then marks points where intensity changes strongly in two directions.",
      "Use Otsu thresholding to create a foreground mask. Opening and closing clean up the mask before the program selects its largest connected region. It measures area, perimeter, and circularity, then computes a Fourier spectrum of the bounding-box crop.",
    ],
    importance: [
      "The sensitivity study repeats the measurements with altered contrast, noise, and filter settings. Mask overlap measures agreement with the baseline run, not accuracy against a human-labeled object.",
    ],
    future: [
      "Compare the masks with hand-drawn outlines on several images to test when the largest foreground region actually corresponds to the intended object.",
    ],
    images: [
      {
        file: "vision-2.png",
        caption: "Sobel gradients and Harris corner detections on the apple image.",
        width: 1092,
        height: 749,
      },
      {
        file: "vision-3.png",
        caption: "Otsu and cleaned masks, the largest region and its boundary, and the frequency spectrum of the bounding-box crop.",
        width: 1094,
        height: 735,
      },
      {
        file: "vision-4.png",
        caption: "MATLAB analysis output and sensitivity measurements across processing settings.",
        width: 1877,
        height: 1013,
      },
    ],
  },
  "predictive-maintenance": {
    overview: [
      "Maintenance decisions depend on estimating how much useful operation remains before equipment reaches failure. This project treats engine health as a time-series regression problem, using the NASA C-MAPSS simulated turbofan degradation datasets to connect sensor observations with remaining useful life.",
      "The repository contains MLP, LSTM, and TCN implementations, saved models, per-engine predictions, and diagnostic plots. The different architectures provide ways to compare a feed-forward baseline with models that explicitly learn temporal relationships.",
    ],
    approach: [
      "Prepare sensor histories and remaining-life targets, inspecting raw signals and the effects of preprocessing.",
      "Train the neural-network architectures and inspect loss curves to understand optimization behavior.",
      "Compare predictions with held-out engine lifetimes using RMSE and MAE, alongside per-engine plots that expose overestimation and underestimation.",
    ],
    importance: [
      "Shows how sensor data can support condition-based maintenance rather than relying only on fixed service intervals.",
      "Makes prediction errors visible at the engine level, where an overly optimistic lifetime estimate can have different consequences from an early maintenance recommendation.",
      "Creates a reproducible comparison of neural architectures using a public degradation benchmark.",
    ],
    future: [
      "Add calibrated uncertainty intervals so maintenance planners can consider confidence as well as a single lifetime estimate.",
      "Evaluate generalization across operating conditions and other C-MAPSS subsets, with explicit separation of engines across training and evaluation.",
      "Explore physics-informed learning and online drift monitoring before considering use with real equipment.",
    ],
    images: [
      {
        file: "rul-training.png",
        caption: "TCN training and validation loss from the repository.",
        width: 1500,
        height: 750,
      },
      {
        file: "rul-lstm.png",
        caption:
          "LSTM test summary: another architecture evaluated in the project.",
        width: 2700,
        height: 750,
      },
    ],
  },
  "tennis-performance": {
    overview: [
      "A player’s performance can sit between categories: the same match may show strong serving but inconsistent execution elsewhere. Label distribution learning represents this ambiguity with a probability distribution across five performance labels instead of reducing every observation to one class.",
      "The notebook uses ATP 2024 statistics and six performance features, comparing AA-kNN, SA-BFGS, WkNN-LDL, LWkNN-LDL, and LDkNN-LDL. Its saved outputs compare both classification decisions and the behavior of the predicted distributions.",
    ],
    approach: [
      "Clean match statistics, construct player-level instances, and derive performance features and target label distributions.",
      "Compare neighborhood weighting strategies and distribution-learning baselines across repeated trials.",
      "Inspect classification loss, error probability, distribution similarity, and optimization convergence rather than relying on one metric.",
    ],
    importance: [
      "Preserves uncertainty and mixed performance characteristics that a hard label can conceal.",
      "Illustrates that the best method can differ by evaluation measure; classification loss and distribution quality answer different questions.",
      "Provides interpretable sports-analytics experiments based on familiar match statistics.",
    ],
    future: [
      "Test player-disjoint and chronological evaluation splits to better measure performance on unseen athletes and future matches.",
      "Study calibration and alternative target distributions to assess whether the probabilities carry useful uncertainty information.",
      "Extend the approach to other tasks with overlapping labels, such as skill assessment or multi-attribute performance analysis.",
    ],
    images: [
      {
        file: "tennis-distributions.png",
        caption:
          "Notebook convergence curves for weighted label-distribution learning.",
        width: 1420,
        height: 472,
      },
      {
        file: "tennis-analysis.png",
        caption: "Notebook comparison of predicted label distributions.",
        width: 1900,
        height: 543,
      },
    ],
  },
  "image-watermarking": {
    overview: [
      "Digital watermarking embeds an ownership signal into an image while aiming to preserve its visual quality. This project uses the Haar wavelet transform to work with image coefficients, then recovers the embedded grayscale watermark to check whether the signal survives.",
      "The MATLAB application makes the process inspectable through Create, Extract, Details, and Evaluate views. Its quality and recovery measurements distinguish how closely the watermarked image resembles the original from how accurately the hidden watermark is recovered.",
    ],
    approach: [
      "Choose cover and watermark images, prepare the watermark, and check available embedding capacity.",
      "Select embedding strength and mode, create a watermarked image, and compare extracted content with the prepared watermark.",
      "Measure PSNR and block SSIM for cover quality, BER and NCC for recovery, then study the effects of compression, cropping, and resizing.",
    ],
    importance: [
      "Demonstrates a practical signal-processing approach to ownership marking and image provenance.",
      "Makes the trade-off between imperceptibility, capacity, and recovery robustness measurable.",
      "Provides a visual experimentation environment instead of treating watermark recovery as an unexplained pass/fail result.",
    ],
    future: [
      "Compare transform-based watermarking with learned embedding and extraction models under a consistent attack benchmark.",
      "Investigate provenance signals for AI-generated media while keeping ownership marking distinct from proof of authenticity.",
      "Extend robustness studies to additional compression settings, geometric transformations, and adversarial modifications.",
    ],
    images: [
      {
        file: "watermark-create.png",
        caption:
          "Actual MATLAB Create view with image embedding and recovery previews.",
        width: 1525,
        height: 768,
      },
      {
        file: "watermark-evaluation.png",
        caption:
          "Actual application evaluation view for robustness experiments.",
        width: 1638,
        height: 768,
      },
    ],
  },
  "travelwise-recommendation-system": {
    overview: [
      "Where would I stay, what could I do nearby, and what would it cost to get there? Roamwise gives each question a different view. Selecting a stay on the map changes which trip appears in the cost chart. Opening a day reveals the places and activities behind its subtotal.",
      "The report audits five data sources: Foursquare places, UNESCO heritage sites, Ticketmaster events, country-to-country route estimates, and city price estimates. A venue’s coordinates help place it on a map, but do not confirm that it is open. Likewise, a category price range is a planning estimate, not a booking quote.",
    ],
    approach: [
      "Sample accommodation candidates, find nearby activities and food, and fit events to the trip dates. For each day, order the selected visits into a short feasible loop.",
      "Rank itineraries by interest coverage, closeness to budget, availability of activity prices, and distance from the stay. Going over budget incurs a penalty rather than excluding a trip.",
      "Compare daily spending by category, then open the itemized itinerary. The daily chart excludes transport, so it answers a different question from the full trip estimate.",
    ],
    importance: [
      "In the Spain test, even the first-ranked itinerary was over budget. Showing the cost breakdown lets a traveler tell the difference between the closest match in the sample and a trip they can afford.",
    ],
    future: [
      "Use a common dollar scale across days so equal prices have equal bar widths, and distinguish missing prices from zero-cost activities.",
      "Include the transfer from the arrival airport to the stay and recalculate all views when a traveler edits a cost.",
    ],
    images: [
      {
        file: "roamwise-2.png",
        caption: "A recommended stay in Lyon with its estimated trip cost and daily itinerary.",
        width: 1126,
        height: 1256,
      },
      {
        file: "roamwise-3.png",
        caption: "Day-one accommodation insights break down individual expenses in Lyon.",
        width: 1119,
        height: 1120,
      },
      {
        file: "roamwise-4.png",
        caption: "Daily costs and route options for the selected itinerary.",
        width: 1129,
        height: 1072,
      },
    ],
  },
  "information-retrieval": {
    overview: [
      "A source file can contain several tagged articles. The parser separates the articles and preserves their document identifiers before it cleans the text. That distinction matters: a search result should point to the article containing a word, not just the file the article came from.",
      "The screenshots follow the same small collection from tokens to index files. Reading across one document reveals its vocabulary; looking up one term reveals which articles contain it. Neither operation assigns a relevance score. Ranking and evaluation are the subject of the separate Query Retrieval project.",
    ],
    approach: [
      "Split on punctuation, lowercase words, discard tokens containing digits, and remove stopwords. Apply stemming so related word forms can share an index entry.",
      "Assign numeric identifiers to terms and documents, then count occurrences within each document to build the forward index.",
      "Reverse those associations into a posting list for each term. Save the list’s location so a lookup does not have to read every preceding entry.",
    ],
    importance: [
      "The dictionaries make the numeric output traceable. A reader can start with a word, find its postings, and recover the original document identifiers and counts.",
    ],
    future: [
      "Measure index size, build time, and term lookup latency as the corpus grows. Test frequent and rare terms separately because their posting lists differ in length.",
    ],
    images: [
      {
        file: "ir-2.png",
        caption: "Inverted index entries mapping terms to document postings.",
        width: 928,
        height: 518,
      },
      {
        file: "ir-3.png",
        caption: "Forward index entries showing terms for each document.",
        width: 955,
        height: 518,
      },
      {
        file: "ir-4.png",
        caption: "Document dictionary mapping document identifiers to their source records.",
        width: 937,
        height: 518,
      },
    ],
  },
  "email-threat-detection": {
    overview: [
      "Email threat classification turns unstructured messages into categories that can support triage. This project uses text preprocessing and TF-IDF features to compare supervised classifiers across harmful, malicious, phishing, solicited, and spam labels.",
      "The repository includes experimental notebooks and a Django application for text classification. The saved experiment reports a perfect score on its own test split; that result is presented with its experimental context rather than treated as evidence of production security effectiveness.",
    ],
    approach: [
      "Prepare labeled messages and normalize textual features for the classification pipeline.",
      "Use cross-validation and parameter searches to compare Naive Bayes, LinearSVC, and logistic regression.",
      "Inspect held-out classification reports and confusion matrices, then expose classification through a web interface.",
    ],
    importance: [
      "Demonstrates an end-to-end path from text features and model selection to an accessible application.",
      "Makes category-specific errors visible, which is more informative for triage than aggregate accuracy alone.",
      "Provides a baseline for studying the distinction between ordinary unwanted content and potentially threatening messages.",
    ],
    future: [
      "Evaluate deduplicated, source-disjoint, and time-separated data to check for leakage and distribution shift.",
      "Study precision-recall trade-offs, calibration, and human review for uncertain or high-impact decisions.",
      "Compare transformer representations with the TF-IDF baseline on independently collected messages before claiming operational gains.",
    ],
    images: [
      {
        file: "email-data.png",
        caption: "Saved notebook visualization of the message dataset.",
        width: 784,
        height: 383,
      },
      {
        file: "email-analysis.png",
        caption:
          "Additional saved notebook visualization from message preprocessing.",
        width: 784,
        height: 383,
      },
    ],
  },
  "automated-essay-grading": {
    overview: [
      "Automated essay scoring studies whether measurable writing features can help estimate assessment outcomes. This notebook combines readability, writing errors, lexical diversity, and cohesion with regression models to investigate score prediction across education groups.",
      "The project compares Lasso and decision-tree predictions for school, college, and graduate essays, exporting diagnostic plots and evaluation summaries. Its negative test R² values in some groups are important limitations: generating scores is not the same as demonstrating dependable assessment quality.",
    ],
    approach: [
      "Extract writing-quality and readability features and organize essay groups by education level.",
      "Train regression models and compare predicted scores with reference scores using held-out evaluation.",
      "Inspect prediction scatterplots, feature relationships, and group-specific errors to identify where the model needs improvement.",
    ],
    importance: [
      "Connects interpretable language features with model behavior instead of producing an unexplained grade.",
      "Shows why evaluation must examine performance separately across different learner groups.",
      "Offers a research foundation for feedback tools that assist educators while leaving assessment decisions under human oversight.",
    ],
    future: [
      "Use larger, independently scored datasets and evaluate agreement with human raters across prompts and groups.",
      "Explore contextual language representations while checking whether added complexity improves generalization.",
      "Investigate rubric-aligned feedback, bias audits, and uncertainty estimates before considering consequential grading use.",
    ],
    images: [
      {
        file: "grading-tree.png",
        caption:
          "Actual college-level decision-tree prediction plot for comparison with Lasso.",
        width: 4170,
        height: 1459,
      },
      {
        file: "grading-features.png",
        caption:
          "Actual exported regression diagnostics across the project’s feature sets.",
        width: 5966,
        height: 5982,
      },
    ],
  },
};

export function getAiProjectImages(
  project: AiProject,
): readonly AiProjectImage[] {
  return [
    {
      file: project.image,
      caption: project.caption,
      width: project.imageWidth,
      height: project.imageHeight,
    },
    ...aiCaseStudies[project.slug].images,
  ];
}
