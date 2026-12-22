# Rotes Licht, grünes Licht

## Anleitung @unplugged

Benutze den `||sensors:warte, bis Farbsensor Farbe erkennt||` Block um Rotes Licht, grünes Licht mit deinem @boardname@ Roboter zu spielen!

![Steinsimulation mit Farbsensor und Motoren](/static/tutorials/redlight-greenlight/redlight-greenlight.gif)

## Schritt 1

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe **2** `||sensors:warte, bis Farbsensor Farbe erkennt||` Blöcke auf den Arbeitsbereich und ziehe sie in die `||loops:dauerhaft||` Schleife.

```blocks
forever(function () { 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue) 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Blue) 
}) 
```

## Schritt 2

Im ersten `||sensors:warte, bis Farbsensor Farbe erkennt||` Block, verwendest Du das zweite Dropdown-Menü, um die grüne Farbe auszuwählen. Im zweiten `||sensors:warte, bis Farbsensor Farbe erkennt||` Block, verwende das zweite Dropdown-Menü, um die rote Farbe auszuwählen.

![Farbauswahl-Dropdown](/static/tutorials/redlight-greenlight/pause-color-sensor-dropdown.png)

```blocks
forever(function () { 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green) 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red) 
}) 
```

## Schritt 3

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:Kettenfahrzeug||` Block auf den Arbeitsbereich und ziehe ihn zwischen die `||sensors:warte, bis Farbsensor Farbe erkennt||` Blöcke.

```blocks
forever(function () { 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green) 
    motors.largeBC.tank(50, 50) 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red) 
}) 
```

## Schritt 4

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:alle Motoren stoppen||` Block in den Arbeitsbereich, und ihn nach dem zweiten `||sensors:warte, bis Farbsensor Farbe erkennt||` Block in die `||loops:dauerhaft||` Schleife.

```blocks
forever(function () { 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Green) 
    motors.largeBC.tank(50, 50) 
    sensors.color3.pauseUntilColorDetected(ColorSensorColor.Red) 
    motors.stopAll() 
})
```

## Schritt 5

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Verbinde einen Farbsensor mit Anschluss 3 deines EV3-Steins und baue deinen Stein mit einem Fahrgestell mit großen Motoren zusammen, die über Anschluss B and C verbunden sind. Sieh dir die Anleitung zum Bau eines *Fahrgestells mit Farbsensor* an. Teste dein Programm; halte dazu rotes, grünes und gelbes Papier oder Legosteine vor den Farbsensor.