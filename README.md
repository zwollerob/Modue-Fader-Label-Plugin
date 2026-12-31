# MODUE – Fader Label

[English](#english) | [Nederlands](#nederlands)

## English

An editable 2-column by 1-row text label for MODUE displays. Place it below a fader to identify the connected device, application or audio channel.

### Features

- 2 × 1 display widget with individually editable text.
- Adjustable text color, background color and font size (14–42 px).
- Automatic font reduction for longer labels.
- Multiple independent labels per preset.
- No Voicemeeter dependency, extra permissions or background polling.

### Installation

1. Download the latest `.tgz` from the Releases page.
2. Open the MODUE desktop app (SDK 2.0 or later).
3. Go to **Settings → Plugins → Upload plugin** and select the package.
4. Add **Fader Label (2x1)** to a free two-column, one-row display area.
5. Edit **Label text** in the widget settings.

Examples: Microphone, Discord, Spotify, Headphones, Hardware OUT A1.

## Nederlands

Een bewerkbare tekstbalk van twee vakken breed en één vak hoog voor MODUE-displays. Plaats deze onder een fader zodat je direct ziet welk apparaat, welke applicatie of welk audiokanaal je bedient.

### Functies

- Displaywidget van 2 × 1 met afzonderlijk bewerkbare tekst.
- Instelbare tekstkleur, achtergrondkleur en lettergrootte (14–42 px).
- Automatische verkleining van lange teksten.
- Meerdere onafhankelijke labels per preset.
- Geen Voicemeeter-afhankelijkheid, extra rechten of achtergrondpolling.

### Installatie

1. Download het nieuwste `.tgz`-bestand via de Releases-pagina.
2. Open de MODUE desktop-app (SDK 2.0 of hoger).
3. Ga naar **Settings → Plugins → Upload plugin** en kies het bestand.
4. Voeg **Fader Label (2x1)** toe op een vrije plek van twee vakken breed en één hoog.
5. Wijzig **Label text** via de widgetinstellingen.

Voorbeelden: Microfoon, Discord, Spotify, Koptelefoon, Hardware OUT A1.

## Development / Ontwikkeling

Built with the [official MODUE Plugin SDK](https://github.com/modue/plugin-sdk).

```sh
npm test
npm pack
```

All four mock SDK and display tests passed. Physical MODUE hardware and the official marketplace checker have not yet been tested.

Alle vier de simulatietests zijn geslaagd. De fysieke MODUE-hardware en de officiële marketplace-checker zijn nog niet getest.

## License / Licentie

MIT. This is an independent community plugin.
