# Sicherheitswarner

## Anleitung @unplugged

Der Infrarot-Sensor nutzt Infrarot-Lichtwellen, um Annäherungen an den Roboter zu erkennen. Baue einen Sicherheitswarner mit dem Infrarot-Sensor.

![Stein im Simulator mit Infrarotsensor](/static/tutorials/security-alert/security-alert.gif)

## Schritt 1

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe einen `||sensors:wenn Infrarotsensor||` Block auf den Arbeitsbereich (du kannst diesen überall platzieren). Wähle `erkannt` aus dem zweiten Dropdown-Menü.

![Sensor erkennt Methoden-Dropdown-Auswahl](/static/tutorials/security-alert/detect-method-dropdown.png)

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {

})
```

## Schritt 2

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Display** ein `||brick:zeige Bild||` auf den Arbeitsbereich und ziehe es in den `||sensors:wenn Infrarotsensor||` Block.

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.expressionsBigSmile)
})
```

## Schritt 3

Verwende im `||brick:zeige Bild||` Block das Dropdown-Menü, um das **STOP** Zeichen auszuwählen.

![Auswahl des Bildes](/static/tutorials/security-alert/show-image-dropdown.png)

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.informationStop1)
})
```

## Schritt 4

Öffne das `||brick:Stein||`-Fach. Ziehe aus dem Abschnitt **Knöpfe** einen `||brick:setze Statuslicht||` Block auf den Arbeitsbereich und ziehen Sie ihn hinter den `||brick:zeige Bild||` Block.

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.informationStop1)
    brick.setStatusLight(StatusLight.Orange)
})
```

## Schritt 5

Verwende im `||brick:setze Statuslicht||` -Block das Dropdown-Menü um `roter Blitz` auszuwählen.

![Auswahlliste für Statusbeleuchtung](/static/tutorials/security-alert/set-status-light-dropdown.png)

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.informationStop1)
    brick.setStatusLight(StatusLight.RedFlash)
})
```

## Schritt 6

Öffne die `||loops:Schleifen||` Toolbox Schublade. Ziehe eine `||loops:wiederhole||` Schleife auf den Arbeitsbereich, und lege sie unter den `||brick:setze Statuslicht||` Block.

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.informationStop1)
    brick.setStatusLight(StatusLight.RedFlash)
    for (let i = 0; i < 4; i++) {

    }
})
```

## Schritt 7

Öffne den `||music:Musik||` Werkzeugkasten. Ziehe einen `||musik:Soundeffekt abspielen, bis zum Ende||` Block auf den Arbeitsbereich, und lege ihn in die `||loops:wiederhole||` Schleife.

```blocks
sensors.infrared1.onEvent(InfraredSensorEvent.ObjectDetected, function () {
    brick.showImage(images.informationStop1)
    brick.setStatusLight(StatusLight.RedFlash)
    for (let i = 0; i < 4; i++) {
        music.playSoundEffectUntilDone(sounds.animalsCatPurr)
    }
})
```

## Schritt 8

Verwende im `||music:Soundeffekt abspielen, bis zum Ende||` Block das Dropdown-Menü, um den Signaleffekt für den `Sicherheitswarner` auszuwählen.

![Soundeffekt-Dropdown-Auswahl](/static/tutorials/security-alert/play-sound-effect-dropdown.png)

## Schritt 9

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Schließe einen Infrarotsensor an Port 1 Deines EV3 Steins an. Teste dein Programm, indem du ein Objekt dem Infrarot-Sensor annäherst – Dein Eindringlingsalarm sollte auslösen, wenn Du zu nah kommst!
