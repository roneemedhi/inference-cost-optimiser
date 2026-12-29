# Inference Cost Optimiser

> Cut inference spend without quietly cutting quality.

Token bills grow faster than revenue, and routing and caching decisions are usually guesswork. This optimiser models usage, model choice, caching and latency together, so you can see the saving and the quality floor it depends on before you change production traffic.

🚀 **Live Interactive Demo:** [Launch App](https://inferencecost.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Inference Cost Optimiser showing Cut inference spend without hurting quality, with verdict and FinOps waterfall](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

AI founders, product teams and FinOps owners whose inference bill has become a line item worth managing.

## What it does

- Scenario dashboard for requests per day, tokens per request and price per 1M tokens.
- Cache hit, routed-to-small-model and quality floor levers, moved together.
- FinOps waterfall, each lever drops the cost line, turn the traffic dial and watch it move.
- Verdict with estimated monthly saving from your own inputs, not a promised percentage.
- Report export and AI Concept Atlas, 710 terms, state saved on your device.

## What to try first

1. Enter current usage and model mix.
2. Try a routing or caching change and watch cost and latency move together.
3. Export the scenario you would defend in a budget review.

## Status

Free to use, no sign-up, no payments. Premium help is enquiry only via [productbyronee.me](https://productbyronee.me).

## Run locally

```bash
python3 -m http.server 8000
# visit http://localhost:8000
npm test
```

## Tech stack

JavaScript, HTML and CSS, static site with no backend and no database. State saves on your device only. Searchable AI Concept Atlas, 710 terms across 12 categories, verified in source. English, Hindi and Spanish, dark and light, reduced-motion support.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
