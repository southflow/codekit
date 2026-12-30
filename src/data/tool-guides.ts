export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ToolGuideContent {
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  related: { title: string; href: string; description: string }[];
}

const related = (title: string, href: string, description: string) => ({ title, href, description });

export const toolGuides: Record<string, ToolGuideContent> = {
  calendar: {
    sections: [
      { heading: 'How to use the calendar', paragraphs: ['Choose a holiday region, move by month or year, and select Today to return to the current date. Weeks begin on Monday. The world clocks use London, New York and Shanghai time zones so you can compare a date across regions.'] },
      { heading: 'Holiday and lunar data', paragraphs: ['UK bank holidays, US federal holidays and China public holidays are shown for the selected month. China mode also calculates lunar dates and the traditional almanac locally with lunar-javascript. Almanac entries are cultural reference data and can differ between rule sets.'] },
      { heading: 'Limits', bullets: ['Holiday rules are maintained as code and should be checked against an official government calendar for legal or payroll decisions.', 'The Chinese lunar and almanac data covers the date range supported by the underlying library.', 'Changing the region changes the time zone used for the Today shortcut.'] },
    ],
    faqs: [
      { question: 'Which day starts the week?', answer: 'The calendar uses Monday as the first day of the week.' },
      { question: 'Are the holidays official?', answer: 'They are local reference data for common UK, US and China holiday rules. Verify dates with the relevant authority before making legal, payroll or travel decisions.' },
      { question: 'Is the calendar data sent to a server?', answer: 'Calendar calculations run in your browser. The page does not request holiday or lunar data from a CodeKit server.' },
    ],
    related: [related('Timestamp Converter', '/time/timestamp/', 'Convert dates and Unix timestamps across time zones.'), related('Timer & Stopwatch', '/utilities/stopwatch/', 'Count down to a date or measure elapsed time.')],
  },
  'color-palette': {
    sections: [
      { heading: 'Choosing a color', paragraphs: ['Click a swatch to copy its hexadecimal value, or enter a CSS color to preview it. Hex values use six hexadecimal digits. RGB uses channel values from 0 to 255, while HSL expresses hue, saturation and lightness.'] },
      { heading: 'Working with the result', paragraphs: ['Use the copied value in CSS, design software or a component token. A color value describes appearance, not accessibility. Check text contrast against the intended background and test the result with more than one display.'] },
      { heading: 'Limits', bullets: ['The grid is a curated palette rather than a complete list of CSS colors.', 'Color appearance changes with display calibration, browser settings and surrounding colors.', 'Hex, RGB and HSL describe the same sRGB color space in different forms.'] },
    ],
    faqs: [
      { question: 'Can I paste a CSS color?', answer: 'Yes. The preview accepts hexadecimal values and rgb() or hsl() CSS notation.' },
      { question: 'Does a palette guarantee accessible contrast?', answer: 'No. Check the foreground and background pair with a contrast checker before publishing.' },
      { question: 'Are the colors device-independent?', answer: 'They are sRGB values. The displayed color can still vary with device calibration and viewing conditions.' },
    ],
    related: [related('HSV Color Picker', '/color/hsv-picker/', 'Choose hue, saturation and brightness interactively.'), related('Web Color Combinations', '/color/color-combinations/', 'Browse grouped palettes and copy hex values.')],
  },
  'color-selector': {
    sections: [
      { heading: 'CSS named colors', paragraphs: ['Choose a named CSS color from the grouped swatches to preview it at full width. The page shows the English name, Chinese name, hexadecimal value and RGB channels for the selected color.'] },
      { heading: 'Named color versus custom color', paragraphs: ['CSS named colors are a fixed vocabulary such as red, navy and rebeccapurple. Many different hex values do not have a CSS name. Use the hex or RGB value when you need a color outside the named list.'] },
      { heading: 'Using the value', bullets: ['Copy the hex value into a CSS declaration or design token.', 'Check contrast with the intended foreground or background.', 'Test the color in light and dark themes and with keyboard focus states.'] },
    ],
    faqs: [
      { question: 'Are these standard CSS colors?', answer: 'The English names and hex values correspond to the CSS named-color vocabulary represented by the page.' },
      { question: 'Why are the Chinese names included?', answer: 'They provide a bilingual label for browsing. The English CSS name and hex value are the interoperable identifiers.' },
      { question: 'Does a named color guarantee accessible contrast?', answer: 'No. Contrast depends on the pair of colors and the text size, so check the final combination.' },
    ],
    related: [related('Online Color Palette', '/color/color-palette/', 'Preview a broader grid of color values.'), related('HSV Color Picker', '/color/hsv-picker/', 'Choose a custom color interactively.')],
  },
  'hsv-picker': {
    sections: [
      { heading: 'HSV controls', paragraphs: ['Select a hue, then adjust saturation and value in the square. The brightness control changes value while preserving the selected hue. The current color is shown as hex, RGB and HSV so you can copy the representation your stylesheet or design tool expects.'] },
      { heading: 'HSV and HSL are different', paragraphs: ['HSV value describes the maximum RGB channel and is useful for picker controls. HSL lightness is calculated differently. Converting between them can produce the same color but the numbers will not generally match.'] },
      { heading: 'Practical checks', bullets: ['Check contrast for text and controls against their final background.', 'Use a design token or shared color name when a value appears in more than one component.', 'Test important states such as hover, focus, disabled and dark mode.'] },
    ],
    faqs: [
      { question: 'Can I enter a color directly?', answer: 'Yes. Enter a supported hex, RGB or HSL value in the lookup field to move the picker to that color.' },
      { question: 'Why do HSV and HSL values differ?', answer: 'They use different definitions for the brightness dimension. They are alternative coordinate systems for the same RGB color.' },
      { question: 'Does this check WCAG contrast?', answer: 'No. Use the selected color with its intended background in a dedicated contrast check.' },
    ],
    related: [related('Online Color Palette', '/color/color-palette/', 'Pick from a fixed grid of common colors.'), related('Image Color Picker', '/color/image-picker/', 'Extract colors from a local image.')],
  },
  'image-picker': {
    sections: [
      { heading: 'Extracting a palette', paragraphs: ['Choose an image file and the tool samples it locally to find dominant colors and a broader palette. Click a swatch to copy its hex value. Nothing in the image is uploaded by this page.'] },
      { heading: 'What dominant means', paragraphs: ['Dominant colors are the colors that occupy the most visual area in the sampled image. Small details can be missed, and similar colors may be grouped together. The result is a useful starting point for a design palette rather than a pixel-perfect color inventory.'] },
      { heading: 'Before using the result', bullets: ['Check contrast against the actual background where text will appear.', 'Remove colors that come from compression, reflections or transparent pixels when they do not represent the design.', 'Keep a small semantic palette such as background, surface, text, accent and status colors.'] },
    ],
    faqs: [
      { question: 'Is my image uploaded?', answer: 'The palette extraction runs in the browser. The image is read locally and is not sent to a CodeKit server.' },
      { question: 'Why are some colors missing?', answer: 'The tool samples and groups colors. Very small details, gradients and near-identical shades may not appear as separate swatches.' },
      { question: 'Can the palette be used as an accessibility palette?', answer: 'It can provide starting colors, but contrast and color-blind checks are still required for the final design.' },
    ],
    related: [related('Online Color Palette', '/color/color-palette/', 'Preview and copy common CSS colors.'), related('Web Color Combinations', '/color/color-combinations/', 'Explore ready-made combinations by hue and mood.')],
  },
  exchange: {
    sections: [
      { heading: 'How rates are calculated', paragraphs: ['Enter an amount, choose a base and target currency, and the table updates from the latest rate set returned by ExchangeRate-API. The displayed result is a conversion using the provider rate, not a guaranteed bank, card or cash rate.'] },
      { heading: 'Freshness and fees', paragraphs: ['Rates are updated by the provider and the page displays the provider date when data loads. Spreads, commissions, taxes and settlement timing are not included. Compare the result with the rate and fee schedule of the service that will process the transaction.'] },
      { heading: 'Privacy and availability', bullets: ['The amount you type is calculated locally and is not included in the rate request.', 'The rate request can reveal your IP address to the public exchange-rate service.', 'If the provider is unavailable, use Retry or check the provider directly before relying on a value.'] },
    ],
    faqs: [
      { question: 'Are these live market rates?', answer: 'They are the latest rates returned by ExchangeRate-API. They may differ from live trading, bank, card and cash rates.' },
      { question: 'Is my amount sent to the provider?', answer: 'No. The page requests a rate table and multiplies your amount in the browser.' },
      { question: 'Can I use the result for accounting?', answer: 'Use it as a reference only. Accounting, tax and settlement records should use the rate source and date required by your policy.' },
    ],
    related: [related('Unit Converter', '/utilities/unit-converter/', 'Convert physical and data units locally.'), related('Timestamp Converter', '/time/timestamp/', 'Inspect the date and time associated with a rate record.')],
  },
  geo: {
    sections: [
      { heading: 'What an IP lookup can tell you', paragraphs: ['The lookup service returns an approximate country, region, city, ISP, organization, ASN, timezone and coordinates for an IPv4 or IPv6 address. Results describe the network registration or geolocation estimate, not the physical location of a person.'] },
      { heading: 'Accuracy and privacy', paragraphs: ['Mobile networks, VPNs, proxies and corporate gateways can place an address far from the user. When you look up an address, that address is sent to ipwho.is. Leaving the field empty sends your public address to the same provider.'] },
      { heading: 'Safe interpretation', bullets: ['Treat city and postal results as approximate.', 'Do not use an IP result alone for identity, fraud, legal service or emergency decisions.', 'Use the ASN and organization fields to investigate network ownership, then confirm with authoritative records.'] },
    ],
    faqs: [
      { question: 'Can an IP address identify a person?', answer: 'Usually no. It can identify a network or approximate region. Additional records and legal process are needed to associate it with a person.' },
      { question: 'Why is my location wrong?', answer: 'Geolocation databases are estimates and can be stale. VPNs, mobile carriers and shared gateways are common causes.' },
      { question: 'Is the looked-up address sent to a third party?', answer: 'Yes. The address is sent to ipwho.is so the provider can return its network and location data.' },
    ],
    related: [related('Calendar', '/calendar/', 'Compare dates and time zones locally.'), related('Timestamp Converter', '/time/timestamp/', 'Convert Unix time in a selected time zone.')],
  },
  'base-converter': {
    sections: [
      { heading: 'Number bases', paragraphs: ['Enter an integer and choose a source and target base. The converter supports binary, quaternary, octal, decimal, hexadecimal and base 32. Prefixes such as 0x, 0b and 0o are accepted where the input base makes them unambiguous.'] },
      { heading: 'Large integers and signs', paragraphs: ['Values are parsed as arbitrary-size integers, so the result does not lose precision at the limits of JavaScript Number. A leading minus sign is preserved. Fractions are not supported because this tool converts integer representations.'] },
      { heading: 'Common uses', bullets: ['Inspect bit masks and protocol fields.', 'Convert IDs or checksums between a human-readable and machine-oriented representation.', 'Verify a value by converting it back to the original base.'] },
    ],
    faqs: [
      { question: 'Does this support decimal fractions?', answer: 'No. It converts integers. Use a calculator or a format-specific method for fractional values.' },
      { question: 'Can it handle very large integers?', answer: 'Yes. The implementation uses BigInt so values are not rounded like ordinary floating-point numbers.' },
      { question: 'Are letters case-sensitive?', answer: 'Hexadecimal input accepts upper- and lower-case letters. The output uses a consistent upper-case representation for bases that use letters.' },
    ],
    related: [related('Bitwise Calculator', '/utilities/bitwise/', 'Apply bitwise operations and inspect binary results.'), related('Calculator', '/utilities/calculator/', 'Evaluate arithmetic expressions.')],
  },
  bitwise: {
    sections: [
      { heading: 'Bitwise operations', paragraphs: ['Enter integers in decimal or with 0x, 0b or 0o prefixes. AND, OR and XOR combine corresponding bits. NOT flips bits within the selected display width. Shifts move bits left or right and can change the signed interpretation.'] },
      { heading: 'Signed and unsigned output', paragraphs: ['The same bit pattern can be read as an unsigned value or a two’s-complement signed value. The displayed width affects how NOT and signed results are interpreted, so choose a width that matches your protocol or integer type.'] },
      { heading: 'Practical checks', bullets: ['Use hexadecimal for masks and register values.', 'Confirm the bit width before comparing a result with a language runtime.', 'Test negative values separately because signed shifts differ between languages.'] },
    ],
    faqs: [
      { question: 'Why does NOT produce a negative number?', answer: 'The result is interpreted using two’s-complement signed representation. The bit pattern itself is also shown in binary and hexadecimal.' },
      { question: 'Can I enter binary and hexadecimal?', answer: 'Yes. Use 0b for binary, 0o for octal and 0x for hexadecimal, or enter decimal integers.' },
      { question: 'Does this match every programming language?', answer: 'The basic operations do, but integer width, overflow and signed shift rules vary. Match the output width to the language type you use.' },
    ],
    related: [related('Base Converter', '/utilities/base-converter/', 'Translate integer representations between bases.'), related('Calculator', '/utilities/calculator/', 'Evaluate arithmetic and scientific expressions.')],
  },
  calculator: {
    sections: [
      { heading: 'Supported expressions', paragraphs: ['Type an expression using arithmetic operators, parentheses, constants pi and e, and functions such as sqrt, sin, cos, tan, log, ln, log2, exp and abs. Trigonometric functions use radians. The evaluator parses the expression instead of executing JavaScript.'] },
      { heading: 'Checking a result', paragraphs: ['Use parentheses to make precedence explicit and compare a result with a known simple case before using it in a report or program. Factorial accepts non-negative integers. Invalid syntax and non-finite results are reported rather than silently converted.'] },
      { heading: 'Limits', bullets: ['Floating-point arithmetic can round results.', 'Very large factorials and powers can overflow.', 'This is an expression evaluator, not a symbolic algebra system.'] },
    ],
    faqs: [
      { question: 'Which angle unit do trigonometric functions use?', answer: 'Radians. Convert degrees before entering a trigonometric expression.' },
      { question: 'Can it solve equations?', answer: 'No. It evaluates an expression and returns a numeric result.' },
      { question: 'Is my expression executed as JavaScript?', answer: 'No. The calculator uses its own parser and evaluator in the browser.' },
    ],
    related: [related('Math Evaluator', '/utilities/math-evaluator/', 'Evaluate expressions with an explicit function list.'), related('Unit Converter', '/utilities/unit-converter/', 'Convert values before calculating.')],
  },
  'math-evaluator': {
    sections: [
      { heading: 'Expression syntax', paragraphs: ['Use numbers, parentheses, +, −, ×, ÷, %, powers, factorial, pi, e and the listed functions. Function names are written in lower case. Trigonometric functions interpret their arguments as radians.'] },
      { heading: 'Reliable results', paragraphs: ['Break a complicated expression into smaller checks, use parentheses around negative bases and confirm units separately. The evaluator reports invalid input and does not execute arbitrary code.'] },
      { heading: 'Limits', bullets: ['Results use ordinary floating-point arithmetic.', 'The tool evaluates expressions, not variables, equations or symbolic derivatives.', 'Very large or undefined results are rejected or displayed as an error.'] },
    ],
    faqs: [
      { question: 'Does it support degrees?', answer: 'Trigonometric functions use radians. Convert degrees to radians before entering the expression.' },
      { question: 'Can I define variables?', answer: 'No. Enter a complete expression using constants and functions supported by the page.' },
      { question: 'Is eval used?', answer: 'No. Expressions are parsed by the calculator implementation in the browser.' },
    ],
    related: [related('Calculator', '/utilities/calculator/', 'Use a scientific calculator interface for the same kind of expressions.'), related('Base Converter', '/utilities/base-converter/', 'Convert integer representations.')],
  },
  'emoji-picker': {
    sections: [
      { heading: 'Finding an emoji', paragraphs: ['Search by the supplied English name or browse the groups. Select an emoji to copy it, then inspect its Unicode code points and code units when you need to place it in source code, JSON or documentation.'] },
      { heading: 'Unicode details', paragraphs: ['An emoji can contain multiple code points joined by variation selectors or zero-width joiners. What users see as one grapheme can therefore occupy several JavaScript UTF-16 code units.'] },
      { heading: 'Compatibility', bullets: ['The glyph depends on the operating system and installed font.', 'Use the code point sequence when a single visible character is not enough.', 'Test emoji in the target UI because fallback fonts can change width and appearance.'] },
    ],
    faqs: [
      { question: 'Why does one emoji have several code points?', answer: 'Some emoji are sequences that combine a base symbol, modifiers, variation selectors or joined people and objects.' },
      { question: 'Will the copied emoji look the same everywhere?', answer: 'No. Rendering is controlled by the device, font and application.' },
      { question: 'Can I use the code point in JavaScript?', answer: 'Use the displayed Unicode code point sequence with the syntax appropriate for your language, such as a JavaScript \\u{...} escape.' },
    ],
    related: [related('Unicode tools', '/encoding/charset/', 'Work with character sets and encoded bytes.'), related('Text Statistics', '/text/text-statistics/', 'Count characters, words, lines and bytes.')],
  },
  'password-generator': {
    sections: [
      { heading: 'Generating a password', paragraphs: ['Choose a length and character sets, optionally remove ambiguous characters, and enable the requirement that each selected set appears. The generator uses crypto.getRandomValues and shuffles the result with secure randomness.'] },
      { heading: 'Choosing length', paragraphs: ['Length contributes more entropy than adding a rarely used symbol. Use a password manager and a unique password for each service. The strength meter is a rough estimate based on length and detected character classes, not a security audit.'] },
      { heading: 'Safety notes', bullets: ['Do not paste generated passwords into a chat or ticket.', 'Store the password in a password manager rather than reusing it.', 'A service may apply its own length and character restrictions.'] },
    ],
    faqs: [
      { question: 'Is the password generated locally?', answer: 'Yes. Randomness and password generation run in the browser, and the result is not sent to a CodeKit server.' },
      { question: 'Does the strength meter prove the password is secure?', answer: 'No. It is a rough entropy estimate and cannot detect breached passwords, user-specific guesses or service-side rules.' },
      { question: 'Should I include symbols?', answer: 'Include them when the target service accepts them, but prioritize a long unique password and a password manager.' },
    ],
    related: [related('Token Generator', '/encryption/token-generator/', 'Generate random tokens with a configurable alphabet.'), related('UUID Generator', '/utilities/uuid/', 'Create standard identifiers and compact random IDs.')],
  },
  'qr-code': {
    sections: [
      { heading: 'Creating a QR code', paragraphs: ['Enter text or a URL, choose the image size, error-correction level and margin, then download the PNG. The QR code is generated in the browser. Scan the downloaded image with the same kind of device your audience will use.'] },
      { heading: 'Error correction and size', paragraphs: ['Higher error correction can recover from more damage but requires a denser symbol. A long payload also creates a denser QR code. Keep the payload short and leave a clear quiet zone around the symbol.'] },
      { heading: 'Before publishing', bullets: ['Test the code at the intended print or screen size.', 'Avoid placing it on a busy background or cropping its margin.', 'Do not encode secrets unless you understand that anyone who scans the code can read them.'] },
    ],
    faqs: [
      { question: 'Is the QR data uploaded?', answer: 'No. Generation happens locally in the browser.' },
      { question: 'Which error-correction level should I choose?', answer: 'Use a lower level for a compact clean display and a higher level when the code may be damaged or overlaid, then test the result.' },
      { question: 'Can a QR code encrypt a secret?', answer: 'No. It encodes data. Anyone with the image and a scanner can read the payload unless you encrypt it separately.' },
    ],
    related: [related('Base64 Encoder', '/encoding/base64/', 'Encode text for text-only transport.'), related('URL Encoder', '/encoding/url/', 'Percent-encode a URL component safely.')],
  },
  'roman-numeral-converter': {
    sections: [
      { heading: 'Supported Roman numerals', paragraphs: ['The converter accepts canonical Roman numerals from I to MMMCMXCIX and converts Arabic integers from 1 to 3999. It uses subtractive notation such as IV, IX, XL, XC, CD and CM.'] },
      { heading: 'Validation', paragraphs: ['Non-canonical sequences are rejected instead of being interpreted loosely. This prevents strings such as IIII or IC from producing an ambiguous result.'] },
      { heading: 'Common uses', bullets: ['Chapter and section labels.', 'Clock faces, event names and historical references.', 'Checking a generated numeral before placing it in a document or interface.'] },
    ],
    faqs: [
      { question: 'What is the supported range?', answer: 'Arabic numbers from 1 through 3999, represented with standard Roman notation.' },
      { question: 'Why is IC invalid for 99?', answer: 'Canonical Roman notation uses XCIX for 99. The converter validates the standard subtractive pairs.' },
      { question: 'Are conversions sent to a server?', answer: 'No. Both directions run locally in the browser.' },
    ],
    related: [related('Base Converter', '/utilities/base-converter/', 'Convert integer representations between bases.'), related('Text Statistics', '/text/text-statistics/', 'Inspect the size of text labels.')],
  },
  stopwatch: {
    sections: [
      { heading: 'Stopwatch and countdown modes', paragraphs: ['Use the stopwatch to measure elapsed time, the duration timer for a fixed countdown, or the date countdown for a future deadline. The page keeps the target date in local browser storage so it can restore it after a refresh.'] },
      { heading: 'Accuracy and alerts', paragraphs: ['The display is updated by browser timers and the elapsed value is calculated from timestamps. Background tabs, sleeping devices and operating-system scheduling can delay visual updates. Keep the page visible when an audible or visual deadline matters.'] },
      { heading: 'Limits', bullets: ['A browser alert is not a guaranteed alarm if the device is asleep or the page is closed.', 'The stored target is local to this browser and device.', 'For regulated timing or benchmarking, use a dedicated clock and measurement method.'] },
    ],
    faqs: [
      { question: 'Does the timer continue when the tab is hidden?', answer: 'The elapsed calculation uses timestamps, but display updates and alerts can be delayed by browser throttling.' },
      { question: 'Where is the target date stored?', answer: 'It is stored in local browser storage and is not sent to a CodeKit server.' },
      { question: 'Can this replace an alarm clock?', answer: 'No. Browser alerts depend on the device, browser permissions and page state.' },
    ],
    related: [related('Calendar', '/calendar/', 'Browse dates, holidays and time zones.'), related('Timestamp Converter', '/time/timestamp/', 'Convert the start or target time to Unix time.')],
  },
  'temperature-converter': {
    sections: [
      { heading: 'Temperature scales', paragraphs: ['Enter a value in any field and the other seven scales update. The page supports Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur and Rømer. Values are converted through Celsius using the published scale formulas.'] },
      { heading: 'Absolute zero and ranges', paragraphs: ['Kelvin and Rankine are absolute scales and cannot represent a value below absolute zero. Historical scales can have negative or unusual values, so use the scale that matches the source data and document the unit explicitly.'] },
      { heading: 'Precision', bullets: ['Results are rounded for display and are not a substitute for instrument precision.', 'Keep the original value and unit when storing measurements.', 'Check whether a source uses an interval, sensor tolerance or calibration correction.'] },
    ],
    faqs: [
      { question: 'Which scale is absolute?', answer: 'Kelvin and Rankine are absolute temperature scales.' },
      { question: 'Why are results rounded?', answer: 'The interface formats results to two decimal places for readability. The displayed value is not a statement about measurement accuracy.' },
      { question: 'Are calculations performed locally?', answer: 'Yes. The conversion formulas run in the browser.' },
    ],
    related: [related('Unit Converter', '/utilities/unit-converter/', 'Convert length, mass, area, volume and other units.'), related('Calculator', '/utilities/calculator/', 'Evaluate a formula using a converted value.')],
  },
  'unit-converter': {
    sections: [
      { heading: 'Using the converter', paragraphs: ['Choose a category, enter a value and select the source and target units. Supported categories include length, mass, temperature, area, volume, speed, time, data storage and angle. Swap reverses the two units.'] },
      { heading: 'Unit definitions', paragraphs: ['Linear conversions use fixed factors. Temperature uses scale-specific formulas. Data storage distinguishes decimal units such as KB and MB from binary units such as KiB and MiB.'] },
      { heading: 'Limits', bullets: ['Results are numeric conversions, not physical measurements or legal definitions.', 'Rounding is for display and can affect very large or very small values.', 'Confirm whether a specification expects decimal or binary storage units.'] },
    ],
    faqs: [
      { question: 'Are KB and KiB the same?', answer: 'No. KB uses 1000 bytes in this tool, while KiB uses 1024 bytes.' },
      { question: 'Can I convert temperatures with the same factor method?', answer: 'No. Temperature uses offsets as well as scaling, so it is handled with dedicated formulas.' },
      { question: 'Does the input leave the browser?', answer: 'No. Unit conversions run locally.' },
    ],
    related: [related('Temperature Converter', '/utilities/temperature-converter/', 'Compare eight temperature scales.'), related('Base Converter', '/utilities/base-converter/', 'Convert integer values between number bases.')],
  },
  'json-yaml': {
    sections: [
      { heading: 'JSON and YAML conversion', paragraphs: ['Choose JSON to YAML or YAML to JSON, paste the input and copy the formatted result. JSON is stricter than YAML. YAML features such as comments, anchors, tags and some scalar types may not survive a round trip.'] },
      { heading: 'Data safety', paragraphs: ['Review the output before committing it to configuration or deployment files. YAML parsers can represent values such as dates and booleans differently from JSON, and a conversion can change formatting even when the data structure is equivalent.'] },
      { heading: 'Limits', bullets: ['The converter parses data rather than preserving comments or original whitespace.', 'The JSON root can become null or a scalar when the YAML input is not an object.', 'Treat untrusted YAML as data and review it before loading it into an application.'] },
    ],
    faqs: [
      { question: 'Are comments preserved?', answer: 'No. The converter serializes parsed data, so comments and original formatting are not retained.' },
      { question: 'Why did a value change type?', answer: 'YAML has implicit scalar rules. A value that looks like a date, boolean or number may be parsed into a different data type before JSON serialization.' },
      { question: 'Is the input uploaded?', answer: 'No. Parsing and conversion run in the browser.' },
    ],
    related: [related('JSON Formatter', '/utilities/json-formatter/', 'Validate, format and minify JSON.'), related('XML ↔ JSON Converter', '/utilities/xml-json/', 'Convert XML structures and attributes to JSON.')],
  },
  'xml-json': {
    sections: [
      { heading: 'XML and JSON mapping', paragraphs: ['XML elements become object keys. Attributes use an @-prefixed key, text nodes use the configured text key, and repeated elements become arrays. The reverse conversion uses those conventions to build XML.'] },
      { heading: 'Round-trip limitations', paragraphs: ['XML and JSON have different data models. Namespaces, mixed content, comments, processing instructions, ordering and some empty-element distinctions may not round-trip exactly. Inspect the result when fidelity matters.'] },
      { heading: 'Safe use', bullets: ['Validate XML before converting it.', 'Review type coercion because numeric-looking attributes and values may be parsed as numbers.', 'Treat converted data as a new representation and test it with the receiving system.'] },
    ],
    faqs: [
      { question: 'How are XML attributes represented?', answer: 'They become keys prefixed with @_ in the JSON representation.' },
      { question: 'Are repeated elements preserved?', answer: 'Repeated elements are represented as arrays when the parser encounters them.' },
      { question: 'Is XML uploaded?', answer: 'No. Parsing and building run in the browser.' },
    ],
    related: [related('JSON Formatter', '/utilities/json-formatter/', 'Validate and format the JSON result.'), related('JSON ↔ YAML Converter', '/utilities/json-yaml/', 'Move structured data between JSON and YAML.')],
  },
};
