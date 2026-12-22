# Touch-Sensorwerte verwenden

## Anleitung @unplugged

Verwende den Touch Sensor Wert, um einen laufenden Motor zu stoppen.

![Berührungssensor und Motor an Stein befestigt](/static/tutorials/touch-sensor-values/touch-to-stop.gif)

## Schritt 1

Öffne das `||brick:Stein||`-Fach. Ziehe einen `||brick:wenn Taste||` Block auf den Arbeitsbereich und platziere ihn irgendwo.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {

})
```

## Schritt 2

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:run||` Block auf den Arbeitsbereich und lasse ihn in den `||brick:wenn Taste||` Block fallen.

```blocks
brick.buttonEnter.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
```

## Schritt 3

Öffne die `||logic:Logik||` Werkzeugkastenschublade. Ziehe einen `||logic:wenn dann||` Block auf den Arbeitsbereich, und lege ihn in die `||loops:dauerhaft||` Schleife.

```blocks
forever(function () {
    if (true) {

    }
})
```

## Schritt 4

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe einen `||sensors:wenn Berührungssensor gedrückt||` Block auf den Arbeitsbereich, und lege ihn in den `||logic:wenn dann||` Block und ersetze damit `true`.

```blocks
forever(function () {
    if (sensors.touch1.isPressed()) {

    }
})
```

## Schritt 5

Öffne den `||music:Musik||` Werkzeugkasten.  Ziehe einen `||music:spiele Soundeffekt||` Block in den Arbeitsbereich und lasse ihn unter den `||logic:wenn dann|` Block fallen.

```blocks
forever(function () {
    if (sensors.touch1.isPressed()) {
        music.playSoundEffect(sounds.animalsCatPurr)
    }
})
```

## Schritt 6

Verwende im `||music:Soundeffekt abspielen||` Block das Dropdown-Menü, um den Sound für den `Sicherheitswarner` auszuwählen.

```blocks
forever(function () {
    if (sensors.touch1.isPressed()) {
        music.playSoundEffect(sounds.informationTouch)
    }
})
```

## Schritt 7

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:stoppe|||` Block auf den Arbeitsbereich und legen ihn unter den `||music:Soundeffekt abspielen||` Block.

```blocks
forever(function () {
    if (sensors.touch1.isPressed()) {
        music.playSoundEffect(sounds.informationTouch)
        motors.largeA.stop()
    }
})
```

## Schritt 8

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf den **Download**-Knopf. Folge den Anweisungen um das Programm auf deinen EV-Stein zu speichern.

Schließe einen großen Motor an Anschluss A und einen Berührungssensor an Anschluss 1 an deinem EV3-Stein an. Teste Dein Programm durch Drücken der ENTER-Taste. Wenn der Motor startet, drücke den Berührungssensor. Hält der Motor wie erwartet an?
