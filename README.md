# AI Calculator

[**Open live demo**](https://sanjai944.github.io/AI-Calculator/)

Use the keypad or keyboard immediately. Voice input depends on browser support and microphone permission.

A voice-enabled calculator by [Sanjai T.](https://sanjai944.github.io/). Use the keypad, keyboard or microphone to enter arithmetic and hear the result read aloud.

## Try it

Download the repository as a ZIP and extract it. Open `index.html` for keypad calculations. For microphone access, start a local server in the extracted folder with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost:8000](http://localhost:8000) in a browser with speech recognition support. Select **Speak calculation** and allow microphone access when prompted.

| Say | Result |
| --- | ---: |
| Twelve plus eight | 20 |
| Nine times three | 27 |
| 18 divided by 3 | 6 |
| 10 minus 2 times 3 | 4 |

The browser's Web Speech API handles recognition and spoken answers. Depending on your browser, audio may be processed online. The calculator uses a local arithmetic parser and does not need API keys, model weights or a build step.

## Controls

- Use digits, decimals, +, −, × and ÷. Multiplication and division take precedence.
- Square root, square and percent apply to the whole expression. Percent divides by 100.
- Use **Enter** or **=** for the result, **Backspace** to edit and **Esc** to clear.
- Uncheck **Speak answers** to silence spoken results.

Voice input accepts digits and English number words from zero through twenty. Say decimal digits separately, as in “two point five times four”. Use digits for larger values. Parentheses and complex expressions are unsupported. Results use floating-point arithmetic rounded to 15 significant digits.

## Tests

Run `node test.js` with a recent Node.js installation. The checks cover arithmetic, sample transcripts and invalid input. Microphone and speaker behavior depends on the browser and device.
