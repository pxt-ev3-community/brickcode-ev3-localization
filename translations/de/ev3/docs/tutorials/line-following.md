# Linienverfolgung

## Anleitung @unplugged

Lasse deinen @boardname@ Roboter mithilfe des Farbsensors einer Linie folgen.

![Stein mit Farbsensoren folgt einer gelben Linie](/static/tutorials/line-following/line-following.gif)

## Schritt 1

Ziehe aus dem Steinmenü `||logic:Logik||` im Abschnitt **Bedingungen** den Block `||logic:wenn dann ansonsten||` auf die Arbeitsfläche und lasse ihn im Block `||loops:dauerhaft||` fallen.

```blocks
forever(function () {
    if (true) {

    } else {

    }
})
```

## Schritt 2

Öffne das Steinmenü `||logic:Logik||` erneut. Ziehe aus dem Abschnitt **Vergleich** den Vergleichsblock `||logic:0 < 0||` auf den Block `||logic:wenn dann ansonsten||`, um damit `wahr` zu ersetzen.

```blocks
forever(function () {
    if (0 < 0) {

    } else {

    }
})
```

## Schritt 3

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe den Block `||sensors:Farbsensor Licht||` heraus und lasse ihn auf der zweiten Eingabe des Vergleichsblocks `||logic:0 < 0||` fallen, um damit das zweite `0` zu ersetzen.

```blocks
forever(function () {
    if (0 < sensors.color3.light(LightIntensityMode.Reflected)) {

    } else {

    }
})
```

## Schritt 4

Wenn der Wert des reflektierten Lichts größer als 40% ist (weiß oder sehr hell), befindet sich unser Roboter außerhalb der Linie, so lenke nach links. Ändere im Vergleichsblock `||logic:0 < 0||` den ersten Vergleichswert von `0` auf `40`.

```blocks
forever(function () {
    if (40 < sensors.color3.light(LightIntensityMode.Reflected)) {

    } else {

    }
})
```

## Schritt 5

Öffne das Steinmenü `||motors:Motoren||`. Ziehe **2** Blöcke `||motors:Steuere Motoren||` heraus und lasse einen im Zweig `||logic:wenn||` und den anderen im Zweig `||logic:ansonsten||` des Blocks `||logic:wenn dann ansonsten||` fallen.

```blocks
forever(function () {
    if (40 < sensors.color3.light(LightIntensityMode.Reflected)) {
        motors.largeBC.tank(50, 50)
    } else {
        motors.largeBC.tank(50, 50)
    }
})
```

## Schritt 6

Ändere die Geschwindigkeit der Motoren im ersten Block `||motors:steuere Motoren||` im Zweig `||logic:wenn||` von `50%`, `50%` auf `5%`, `15%`. Dies verlangsamt den Roboter und er lenkt nach links (Motor **C** dreht sich schneller als Motor **B**).

```blocks
forever(function () {
    if (40 < sensors.color3.light(LightIntensityMode.Reflected)) {
        motors.largeBC.tank(5, 15)
    } else {
        motors.largeBC.tank(50, 50)
    }
})
```

## Schritt 7

Ändere die Geschwindigkeit der Motoren im zweiten Block `||motors:steuere Motoren||` im Zweig `||logic:ansonsten||` von `50%`, `50%` auf `15%`, `5%`. Dies verlangsamt den Roboter und er lenkt nach rechts (Motor **B** dreht sich schneller als Motor **C**).

```blocks
forever(function () {
    if (40 < sensors.color3.light(LightIntensityMode.Reflected)) {
        motors.largeBC.tank(5, 15)
    } else {
        motors.largeBC.tank(15, 5)
    }
})
```

## Schritt 8 @fullscreen

Probiere deinen Code im EV3-Simulator aus.

![Stein mit Farbsensoren folgt einer gelben Linie](/static/tutorials/line-following/line-following.gif)

Bewege den Schieberegler unter dem Farbsensor, um die reflektierte Lichtintensität zu ändern und kontrolliere, ob sich die Motoren wie erwartet bewegen.

## Schritt 9

Verbinde deinen EV3-Stein über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf **Download**. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Verbinde einen Farbsensor mit Anschluss 3 deines EV3-Steins und baue deinen Stein mit einem Fahrgestell mit großen Motoren zusammen, die über Anschluss B and C verbunden sind. Sieh dir die Anleitung zum Bau eines *Fahrgestells mit Farbsensor* an. Teste dein Programm, indem du deinen Roboter rechts von einer dicken schwarzen Linie platzierst und ihn fahren lässt!