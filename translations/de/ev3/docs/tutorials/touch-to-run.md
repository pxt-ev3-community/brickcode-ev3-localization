# Beim Berühren laufen lassen

## Einleitung @unplugged

Benutze den Berührungssensor um einen Motor laufen zu lassen.

![Großer Motor mit Stein verbunden](/static/tutorials/touch-to-run/touch-to-run.gif)

## Schritt 1

Öffne das Steinmenü `||sensors:Sensoren||`. Ziehe **2** `||sensors:wenn Berührungssensor||`-Blöcke irgendwo auf die Arbeitsfläche.

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {

})
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {

})
```

## Schritt 2

Ändere in einem der `||sensors:wenn Berührungssensor||`-Blöcke den Wert im zweiten Drop-Down-Menü von `gedrückt` auf `losgelassen`.

![Berührungssensor-Aktion-Drop-Down](/static/tutorials/touch-to-run/on-touch-dropdown.png)

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {

})
sensors.touch1.onEvent(ButtonEvent.Released, function () {

})
```

## Schritt 3

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:laufen lassen||`-Block auf die Arbeitsfläche, und lasse ihn in den `||sensors:wenn Berührungssensor gedrückt||`-Block fallen.

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
sensors.touch1.onEvent(ButtonEvent.Released, function () {

})
```

## Schritt 4

Öffne das Steinmenü `||motors:Motoren||`. Ziehe einen `||motors:schalte ab||`-Block auf die Arbeitsfläche, und lasse ihn in den `||sensors:wenn Berührungssensor losgelassen||`-Block fallen.

```blocks
sensors.touch1.onEvent(ButtonEvent.Pressed, function () {
    motors.largeA.run(50)
})
sensors.touch1.onEvent(ButtonEvent.Released, function () {
    motors.largeA.stop()
})
```

## Schritt 5

Verbinde deinen EV3-Stein jetzt über ein USB-Kabel mit dem Computer und klicke am unteren Bildschirmrand auf **Herunterladen**. Folge den Anweisungen um das Programm auf deinen EV3-Stein zu speichern.

Schließe einen großen Motor an Anschluss A und einen Berührungssensor an Anschluss 1 an deinem EV3-Stein an. Teste dein Programm; drück dazu den Berührungssensor und lass ihn wieder los – startet und stoppt der Motor wie erwartet?
