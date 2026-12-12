import { calculatorsDetailsDb } from '../lib/tool-content/details/calculatorsDb';
import { convertDetailsDb } from '../lib/tool-content/details/convertDb';
import { devDetailsDb } from '../lib/tool-content/details/devDb';
import { imageDetailsDb } from '../lib/tool-content/details/imageDb';
import { pdfDetailsDb } from '../lib/tool-content/details/pdfDb';
import { qrDetailsDb } from '../lib/tool-content/details/qrDb';
import { seoDetailsDb } from '../lib/tool-content/details/seoDb';
import { textDetailsDb } from '../lib/tool-content/details/textDb';
import { randomDb } from '../lib/tool-content/details/randomDb';
import { mediaDb } from '../lib/tool-content/details/mediaDb';

const allDetailsDb: Record<string, { whyNeed: string; howWorks: string; whenToUse: string }> = {
  ...calculatorsDetailsDb,
  ...convertDetailsDb,
  ...devDetailsDb,
  ...imageDetailsDb,
  ...pdfDetailsDb,
  ...qrDetailsDb,
  ...seoDetailsDb,
  ...textDetailsDb,
  ...randomDb,
  ...mediaDb
};

function cleanMarkdown(str: string): string {
  if (!str) return '';
  return str
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();
}

function cleanHowWorks(str: string): string {
  let clean = cleanMarkdown(str);
  clean = clean.replace(/^The browser-based application reads parameters in-memory\.\s*/i, '');
  clean = clean.replace(/^Specifically,\s*/i, '');
  if (clean.length > 0) {
    clean = clean[0].toUpperCase() + clean.slice(1);
  }
  return clean;
}

// Map format abbreviations to full descriptive terms
function getFormatName(fmt: string): string {
  const f = fmt.toLowerCase();
  if (f === 'jpg' || f === 'jpeg') return 'JPEG image';
  if (f === 'png') return 'PNG graphic';
  if (f === 'webp') return 'WebP photo';
  if (f === 'svg') return 'SVG vector graphic';
  if (f === 'pdf') return 'PDF document';
  if (f === 'heic') return 'Apple HEIC image';
  if (f === 'gif') return 'animated GIF';
  return fmt.toUpperCase();
}

// Main vocabulary pool for specific tool actions
const toolActions: Record<string, string> = {
  // Calculators - Finance
  'cagr-calculator': 'Compute the Compound Annual Growth Rate (CAGR) for multi-year investment portfolios',
  'fd-calculator': 'Calculate Fixed Deposit maturity amounts, interest yields, and overall wealth gains',
  'roi-calculator': 'Evaluate return on investment metrics, annualized performance percentages, and capital growth',
  'currency-converter': 'Convert currency values across global exchange rates with accurate calculations',
  'mortgage-calculator': 'Estimate monthly mortgage installments including property taxes, interest, and home insurance fees',
  'loan-calculator': 'Compute monthly loan amortization schedules, total interest charges, and repayment timelines',
  
  // Calculators - Tax & Business
  'income-tax-calculator': 'Estimate income tax liabilities under Old and New tax regimes with custom deductions',
  'gst-calculator': 'Determine Goods and Services Tax (GST) amounts by adding or removing tax values',
  'discount-calculator': 'Calculate percentage discount savings, final markdown sales prices, and net price reductions',
  'profit-calculator': 'Assess sales markup values, cost parameters, profit amounts, and final profit margins',
  'youtube-earnings-calculator': 'Estimate daily, monthly, and annualized earnings potential for YouTube content creators',
  'adsense-revenue-calculator': 'Compute Google AdSense revenue projections based on page impressions, CTR, and CPC targets',
  'simple-interest-calculator': 'Calculate simple interest earnings, principal amounts, interest rates, or term durations',
  'salary-calculator': 'Convert wage rates across hourly, daily, weekly, monthly, and annual salaries',

  // Calculators - Math & Science
  'percentage-calculator': 'Evaluate percentage differences, growth rates, margins, and fractional proportions',
  'cgpa-calculator': 'Compute cumulative grade point averages (CGPA) and convert grades to percentages',
  'scientific-calculator': 'Solve complex mathematical formulas, trigonometry, logarithmic values, and algebraic equations',
  'basic-calculator': 'Run fundamental arithmetic equations including addition, subtraction, division, and multiplication',

  // Calculators - Health & Date
  'age-calculator': 'Determine exact chronological age in years, months, and days, and countdown to your next birthday',
  'date-difference-calculator': 'Calculate the exact number of years, months, and days difference between two selected calendar dates',
  'bmi-calculator': 'Estimate body mass index (BMI) ranges and evaluate healthy weight parameters',
  'calorie-calculator': 'Calculate Basal Metabolic Rate (BMR) and daily calorie targets based on exercise goals',
  'tip-calculator': 'Determine bill splitting ratios, exact tip percentages, and individual payment shares',
  'time-duration-calculator': 'Compute elapsed time spans in hours, minutes, and seconds between two timestamps',

  // Text Tools - Formatting & Manipulation
  'word-counter': 'Count raw word limits, character counts, sentences, and paragraph tags in real-time',
  'character-counter': 'Track character lengths, space counts, and text layouts instantly',
  'case-converter': 'Convert case structures between uppercase, lowercase, sentence case, and title case',
  'remove-duplicate-lines': 'Identify and purge identical lines or list items from text files',
  'text-sorter': 'Rearrange lists and content lines alphabetically, numerically, or in reverse order',
  'text-compare': 'Analyze differences between two text blocks side-by-side with visual highlights',
  'text-diff': 'Compare draft versions to identify line edits and character changes',
  'remove-extra-spaces': 'Clean up text strings by stripping redundant spacing, tabs, and empty line breaks',
  'line-counter': 'Determine the exact count of lines and blank lines in your documents',
  'sentence-counter': 'Count sentences in copy drafts to evaluate readability indices',
  'paragraph-counter': 'Inspect text structure to find paragraph counts and average reading times',
  'text-reverser': 'Reverse character letter orders or word positions in your text layouts',
  'slug-generator': 'Convert title phrases into clean, URL-friendly web routing slug formats',
  'find-replace': 'Locate target words and replace them with updated text parameters',
  'text-uppercase': 'Format all letters in your copy drafts to uppercase block layouts',
  'text-lowercase': 'Convert all text block structures to lowercase formats instantly',
  'capitalize-text': 'Capitalize the first letter of each sentence in your text block automatically',
  'title-case': 'Format headings and text lists to standard Title Case capitalization styles',

  // Text Tools - Generators
  'lorem-ipsum': 'Generate standard Lorem Ipsum placeholder paragraphs for layouts and templates',
  'random-text': 'Generate random alphanumeric strings, password sequences, or character lists',

  // Developer Tools - Formatters & Beautifiers
  'json-formatter': 'Prettify and format raw JSON data trees with custom indentation styles',
  'json-validator': 'Validate JSON schemas and troubleshoot formatting issues or syntax errors',
  'xml-formatter': 'Format and indent nested XML tag trees for improved code readability',
  'yaml-formatter': 'Beautify and format YAML documents to align parameters correctly',
  'sql-formatter': 'Format complex SQL queries to clean syntax structures and uppercase keywords',
  'code-beautifier': 'Beautify HTML markups, CSS rules, and JavaScript codes into clean layouts',

  // Developer Tools - Encoders, Decoders & Decrypters
  'base64-encoder-decoder': 'Convert plain text strings to Base64 formats or decode Base64 data coordinates',
  'url-encoder-decoder': 'Percent-encode query parameters or decode URL address components',
  'jwt-decoder': 'Decode JSON Web Token (JWT) header parameters and payload data locally',
  'html-encoder-decoder': 'Convert characters to HTML entities or parse entity codes back to text',

  // Developer Tools - Minifiers & Testers
  'html-minifier': 'Minify HTML source code by stripping spaces, comments, and empty blocks',
  'css-minifier': 'Compress CSS stylesheets by optimizing selectors, declarations, and line endings',
  'js-minifier': 'Minify JavaScript scripts by streamlining code structure and variable layouts',
  'regex-tester': 'Test regular expression patterns against target texts with live match highlighting',

  // Developer Tools - Utilities & Previewers
  'uuid-generator': 'Generate cryptographically secure version 4 RFC4122 compliant UUID strings',
  'hash-generator': 'Compute SHA-256, SHA-512, MD5, and SHA-1 cryptographic hashes locally',
  'color-picker-tool': 'Select color shades, build custom gradients, and design HEX palettes',
  'hex-to-rgb': 'Convert HEX hexadecimal color codes into RGB triplet values',
  'rgb-to-hex': 'Convert RGB color coordinates into standard HEX hexadecimal strings',
  'timestamp-converter': 'Convert human-readable calendar dates to epoch timestamps and vice versa',
  'unix-time-converter': 'Show the current Unix epoch time ticks in seconds and milliseconds',
  'markdown-previewer': 'Compose Markdown files and preview rendered HTML layers dynamically',
  'html-previewer': 'Render HTML codes in a secure, sandboxed frame with real-time updates',
  'web-compiler': 'Compile and run HTML, CSS, and JS codes live in your browser tab',
  'cron-generator': 'Build visual CRON expressions and decode scheduling configurations into plain English',
  'password-generator': 'Generate cryptographically strong, random passwords with custom parameters',
  'bcrypt-generator': 'Generate and verify Bcrypt password credentials with custom salt factors',
  'css-gradient-generator': 'Design linear, radial, and conic CSS background gradients visually',
  'css-box-shadow': 'Create custom CSS box shadow codes with offsets, spreads, and blur settings',
  'color-contrast-checker': 'Verify foreground and background color combinations against WCAG contrast rules',

  // Developer Tools - Media
  'svg-optimizer': 'Clean and optimize SVG vector markups by stripping metadata, tags, and coordinates',
  'pdf-image-extractor': 'Extract and download all image files embedded inside a PDF document',

  // Image Editing, Media, Random, Converters & Calculators
  'crop-image': 'Crop images interactively using custom aspect ratios or freeform pixel selection in your browser',
  'image-resizer': 'Resize image dimensions by exact pixels or percentage while preserving aspect ratio',
  'rotate-image': 'Rotate images clockwise or counter-clockwise by 90 degrees or custom angles',
  'flip-image': 'Flip and mirror images horizontally or vertically with instant canvas preview',
  'image-upscaler': 'Increase image resolution smoothly with anti-aliased scaling directly in your browser',
  'image-enhancer': 'Enhance photo clarity, color vibrancy, and exposure balance locally',
  'image-sharpen': 'Sharpen blurry edges and micro-details on photographs without server uploads',
  'image-denoiser': 'Reduce visual grain and digital noise in low-light photographs locally',
  'brightness-and-contrast-adjuster': 'Fine-tune photo brightness, contrast, highlights, and shadows interactively',
  'color-adjuster': 'Adjust image saturation, hue, warmth, exposure, and color balance in real time',
  'grayscale': 'Convert color photos into balanced black-and-white grayscale images locally',
  'color-to-black-and-white': 'Convert color photographs into classic monochrome black-and-white tones',
  'black-and-white-to-color': 'Apply warm, sepia, vintage, or custom color tints to monochrome images',
  'blur-image': 'Apply smooth Gaussian blur effects to backgrounds or sensitive details in photos',
  'pixelate-image': 'Pixelate or mosaic-censor faces, license plates, and private areas locally',
  'add-watermark-to-image': 'Add customizable text or tiled copyright watermarks onto images locally',
  'add-text-on-image': 'Overlay styled typography, captions, and banners directly onto photos',
  'add-logo-overlay': 'Place transparent brand logos or badges onto photos with drag-and-drop scaling',
  'gif-maker': 'Combine sequential frames or photos into animated GIF files directly in your browser',
  'heic-to-jpg': 'Convert Apple iPhone HEIC and HEIF photographs to universal JPG format locally',
  'emi-calculator': 'Calculate Equated Monthly Installments (EMI), total interest payable, and repayment totals',
  'sip-calculator': 'Project Systematic Investment Plan (SIP) maturity wealth and compounded returns',
  'compound-interest-calculator': 'Model compound interest growth across daily, monthly, quarterly, or annual compounding',
  'online-voice-recorder': 'Record crystal-clear voice memos and audio clips locally using your microphone',
  'audio-trimmer': 'Cut and trim MP3 or WAV audio tracks visually inside your web browser',
  'text-to-speech': 'Convert written text into spoken audio using native browser speech synthesis voices',
  'speech-to-text': 'Transcribe spoken microphone audio into real-time editable text locally',
  'screen-recorder': 'Capture screen recordings and browser tabs with optional system or mic audio locally',
  'webcam-recorder': 'Record webcam video clips directly in your browser without installing software',
  'wheel-spinner': 'Create and spin a customizable random prize or decision wheel directly in your browser',
  'random-number': 'Generate unbiased random numbers within any minimum and maximum range locally',
  'dice-roller': 'Roll virtual multi-sided tabletop dice instantly with zero setup',
  'coin-flipper': 'Flip a fair virtual coin using browser cryptographic randomness',
  'length-converter': 'Convert metric and imperial length units including meters, kilometers, feet, and miles',
  'weight-converter': 'Convert mass and weight measurements across kilograms, grams, pounds, and ounces',
  'temperature-converter': 'Convert temperatures accurately between Celsius, Fahrenheit, and Kelvin scales',
  'area-converter': 'Convert surface area units including square meters, acres, hectares, and square feet',
  'volume-converter': 'Convert liquid and dry volume measurements across liters, gallons, milliliters, and cups',
  'speed-converter': 'Convert velocity units between km/h, mph, meters per second, and knots',
  'time-converter': 'Convert time intervals across seconds, minutes, hours, days, weeks, and years',
  'data-storage-converter': 'Convert digital storage units across bytes, KB, MB, GB, and TB',
  'fuel-efficiency-converter': 'Convert fuel economy metrics between km/L, MPG, and L/100km',
  'angle-converter': 'Convert geometric angle measurements between degrees, radians, and gradians',
  'pressure-converter': 'Convert pressure units across Pascals, bar, PSI, and standard atmospheres',
  'energy-converter': 'Convert energy units between Joules, calories, kilowatt-hours, and BTUs',
  'power-converter': 'Convert mechanical and electrical power between watts, kilowatts, and horsepower',
  'frequency-converter': 'Convert wave and clock frequency units across Hz, kHz, MHz, and GHz',
  'number-base-converter': 'Convert numbers seamlessly between Binary, Octal, Decimal, and Hexadecimal',

  // PDF Tools - Management
  'merge-pdf': 'Combine multiple PDF documents into a single unified file in your chosen order',
  'split-pdf': 'Split a PDF document into multiple files by specifying custom page ranges',
  'rotate-pdf': 'Rotate PDF document pages by 90, 180, or 270 degrees locally',
  'delete-pdf-pages': 'Remove selected page layouts from your PDF document easily',
  'rearrange-pdf-pages': 'Rearrange the order of PDF pages visually using simple drag and drop features',
  'extract-pdf-pages': 'Extract and download specific pages or ranges from a PDF document',

  // PDF Tools - Conversion
  'jpg-to-pdf': 'Convert JPEG, PNG, or BMP image files into a single structured PDF document',
  'pdf-to-jpg': 'Convert PDF document pages into high-resolution JPG images',

  // PDF Tools - Utilities
  'compress-pdf': 'Optimize and reduce the file size of PDF documents while maintaining document layout',
  'sign-pdf': 'Place a digital signature on PDF pages by drawing or uploading signature files',
  'certificate-editor': 'Create, edit, and design professional certificates using templates, custom text layouts, and freehand drawing',
  'watermark-pdf': 'Add customized text or image watermark layers to PDF pages',
  'protect-pdf': 'Secure PDF files with custom passwords and encryption standards',
  'metadata-viewer': 'Inspect hidden PDF metadata details, creation dates, software producers, and file statistics',
  'page-counter': 'Inspect and count pages of multiple PDF documents to compute total sheets',
  'pdf-to-text': 'Extract readable text contents from PDF documents to copy or save',

  // QR Tools
  'qr-code-generator': 'Generate styled, custom QR code symbols for URLs, Wi-Fi networks, and contact details',
  'qr-code-scanner': 'Scan and decode QR codes from camera feeds, image files, or PDF document pages',
  'url-qr-code-generator': 'Convert web addresses and URLs into styled, scannable QR code symbols',
  'text-qr-code-generator': 'Convert plain text sentences or messages into scannable QR code grids',
  'wifi-qr-code-generator': 'Create scannable QR codes containing Wi-Fi access credentials and security settings',
  'vcard-qr-code-generator': 'Generate scannable vCard QR codes to easily share phone numbers and addresses',
  'email-qr-code-generator': 'Generate scannable email QR codes pre-filled with messages and subject parameters',
  'sms-qr-code-generator': 'Create scannable SMS QR codes pre-loaded with phone numbers and body layouts',
  'instagram-qr-code-generator': 'Generate scannable QR codes that link directly to Instagram profile pages',
  'facebook-qr-code-generator': 'Create scannable QR codes linking to Facebook profile timelines or business pages',
  'twitter-qr-code-generator': 'Generate scannable QR codes that direct users to Twitter profile links',
  'upi-qr-code-generator': 'Generate secure UPI payment QR codes pre-configured with merchant VPA IDs and amounts'
};

export function getDynamicToolDescription(
  toolId: string,
  toolName: string,
  categoryId: string,
  collectionId: string,
  type: 'description' | 'seoDescription'
): string {
  let actionText = '';

  // 1. Check if tool has an explicit action description
  if (toolActions[toolId]) {
    actionText = toolActions[toolId] + '.';
  } else {
    // Fallback parsing based on common pattern names
    if (toolId.includes('-to-')) {
      const parts = toolId.split('-to-');
      const from = getFormatName(parts[0]);
      const to = getFormatName(parts[1].replace('-guide', ''));
      actionText = `Convert ${from} files into ${to} formats instantly.`;
    } else if (toolId.includes('compress')) {
      const label = toolId.replace('-compressor', '').replace('compress-', '');
      const format = getFormatName(label);
      actionText = `Reduce the file size and compress ${format} assets while preserving quality.`;
    } else if (toolId.includes('generator') || toolId.includes('maker')) {
      actionText = `Generate customized ${toolName.toLowerCase()} assets using local browser configurations.`;
    } else if (toolId.includes('scanner') || toolId.includes('picker') || toolId.includes('detector')) {
      actionText = `Analyze and extract information from your files using the local ${toolName.toLowerCase()} script.`;
    } else {
      // General fallback based on category
      if (categoryId === 'image') {
        actionText = `Process, optimize, and analyze ${toolName.toLowerCase()} parameters in your browser.`;
      } else if (categoryId === 'pdf') {
        actionText = `Manage, edit, and adjust ${toolName.toLowerCase()} files locally without downloads.`;
      } else if (categoryId === 'calculators') {
        actionText = `Evaluate numerical equations and verify results with the online ${toolName.toLowerCase()}.`;
      } else if (categoryId === 'convert') {
        actionText = `Convert measurements and calculate units with the ${toolName.toLowerCase()} module.`;
      } else {
        actionText = `Use the browser-based ${toolName.toLowerCase()} locally with fast client-side execution and zero uploads.`;
      }
    }
  }

  // 2. Map descriptions from details database
  const entry = allDetailsDb[toolId];
  if (entry) {
    const why = cleanMarkdown(entry.whyNeed);
    const how = cleanHowWorks(entry.howWorks);

    if (type === 'description') {
      // Brief, actionable description (2 sentences: specific action + specific whyNeed)
      return `${actionText} ${why}`;
    } else {
      // Rich SEO description (3 sentences: action + whyNeed + howWorks)
      return `${actionText} ${why} ${how}`;
    }
  }

  return actionText;
}
